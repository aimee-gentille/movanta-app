import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Package, Sofa, HardHat, Wrench, MapPin, Sparkles, Star, BadgeCheck, ArrowLeftRight, Clock, CircleCheck, Search } from 'lucide-react'
import { PageHeader, Modal } from '../../components/ui'
import { towns, findMatches, rwf, distanceKm } from '../../data/mock'

const categories = [
  { v: 'goods', l: 'Goods', icon: Package },
  { v: 'furniture', l: 'Furniture', icon: Sofa },
  { v: 'materials', l: 'Materials', icon: HardHat },
  { v: 'equipment', l: 'Equipment', icon: Wrench },
]
const types = [['any', 'Any'], ['pickup', 'Pickup / van'], ['truck', 'Truck'], ['heavy', 'Heavy truck']]

function TruckArt({ small }) {
  return (
    <svg width="64" height="36" viewBox="0 0 80 44" aria-hidden="true">
      <rect x="2" y={small ? 14 : 6} width={small ? 40 : 48} height={small ? 20 : 28} rx="3" fill="#1557E0" />
      <path d={`M${small ? 42 : 50} 16h14l10 10v8H${small ? 42 : 50}z`} fill="#0B2350" />
      <circle cx="16" cy="36" r="6" fill="#0C1B3A" /><circle cx="62" cy="36" r="6" fill="#0C1B3A" />
    </svg>
  )
}

export default function NewRequest() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const [form, setForm] = useState({ cat: 'goods', from: params.get('from') || 'Kigali', to: params.get('to') || 'Musanze', kg: params.get('kg') || '5000', when: 'today', type: 'any' })
  const [results, setResults] = useState(params.get('from') ? findMatches({ from: form.from, to: form.to, kg: +form.kg, type: 'any' }) : null)
  const [picked, setPicked] = useState(null)
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))
  const same = form.from === form.to

  const search = (e) => {
    e.preventDefault()
    if (same) return
    setResults(findMatches({ from: form.from, to: form.to, kg: Math.max(10, +form.kg || 0), type: form.type }))
  }
  const confirm = () => {
    const booking = { id: 'MV-' + String(Date.now()).slice(-5), from: form.from, to: form.to, cargo: categories.find((c) => c.v === form.cat).l, kg: +form.kg, status: 'Scheduled', progress: 0, transporter: picked.name, driver: picked.driver, plate: picked.plate, price: picked.price, date: 'Today' }
    navigate(`/customer/track/${booking.id}`, { state: { booking } })
  }

  return (
    <>
      <PageHeader title="Ship cargo" subtitle="Tell us what's moving. AI finds the best ride." />
      <div className="grid items-start gap-6 xl:grid-cols-[420px_1fr]">
        <form onSubmit={search} className="card space-y-5 p-6 xl:sticky xl:top-24">
          <div>
            <p className="label">What are you moving?</p>
            <div className="grid grid-cols-4 gap-2">
              {categories.map((c) => (
                <button type="button" key={c.v} onClick={() => set('cat', c.v)} className={`flex flex-col items-center gap-2 rounded-xl border-2 py-3 text-xs font-semibold transition ${form.cat === c.v ? 'border-brand bg-brand-50 text-brand' : 'border-line text-ink-500 hover:border-brand/40'}`}>
                  <c.icon size={22} /> {c.l}
                </button>
              ))}
            </div>
          </div>

          <div className="relative space-y-3">
            {[['from', 'Pickup', 'text-navy'], ['to', 'Delivery', 'text-emerald-600']].map(([k, l, c]) => (
              <div key={k}>
                <label className="label" htmlFor={k}>{l}</label>
                <div className="relative">
                  <MapPin size={18} className={`absolute left-3.5 top-1/2 -translate-y-1/2 ${c}`} />
                  <select id={k} value={form[k]} onChange={(e) => set(k, e.target.value)} className="input appearance-none pl-10">
                    {Object.keys(towns).map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>
              </div>
            ))}
            <button type="button" onClick={() => setForm((f) => ({ ...f, from: f.to, to: f.from }))} className="absolute right-3 top-[52px] z-10 grid h-9 w-9 place-items-center rounded-full border border-line bg-white shadow-card hover:text-brand" aria-label="Swap"><ArrowLeftRight size={16} className="rotate-90" /></button>
            {same && <p className="text-sm font-medium text-rose-600">Pickup and delivery must be different.</p>}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div><label className="label" htmlFor="kg">Weight (kg)</label><input id="kg" inputMode="numeric" className="input" value={form.kg} onChange={(e) => set('kg', e.target.value.replace(/\D/g, ''))} /></div>
            <div><label className="label" htmlFor="when">When</label>
              <select id="when" className="input" value={form.when} onChange={(e) => set('when', e.target.value)}><option value="today">Today</option><option value="tomorrow">Tomorrow</option><option value="week">This week</option></select></div>
          </div>

          <div>
            <p className="label">Vehicle</p>
            <div className="flex flex-wrap gap-2">
              {types.map(([v, l]) => <button type="button" key={v} onClick={() => set('type', v)} className={`h-10 rounded-xl px-4 text-sm font-semibold transition ${form.type === v ? 'bg-navy text-white' : 'bg-canvas text-ink-500 hover:text-ink'}`}>{l}</button>)}
            </div>
          </div>

          <button className="btn-primary h-12 w-full" disabled={same}><Sparkles size={18} /> Find best matches</button>
        </form>

        <div>
          {!results && (
            <div className="card grid place-items-center px-6 py-20 text-center">
              <span className="grid h-16 w-16 place-items-center rounded-2xl bg-brand-50 text-brand"><Search size={28} /></span>
              <h3 className="mt-5 text-xl font-bold">Your matches appear here</h3>
              <p className="mt-1 max-w-sm text-ink-500">Ranked by route, price, rating and return-trip savings.</p>
            </div>
          )}
          {results && (
            <>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-bold">{results.length} matches · {form.from} → {form.to}</h2>
                <span className="chip bg-canvas text-ink-500">{distanceKm(form.from, form.to)} km · {(+form.kg).toLocaleString()} kg</span>
              </div>
              {results.length === 0 && <div className="card p-10 text-center text-ink-500">No vehicle fits right now. Try "Any" vehicle or split the load.</div>}
              <div className="space-y-4">
                {results.map((m, i) => (
                  <div key={m.id} className={`card relative p-5 transition hover:shadow-lift ${i === 0 ? 'ring-2 ring-emerald-500' : ''}`}>
                    {i === 0 && <span className="chip absolute -top-3 left-5 bg-emerald-500 text-white"><Sparkles size={12} /> Best match</span>}
                    <div className="grid gap-4 sm:grid-cols-[80px_1fr_auto] sm:items-center">
                      <div className="hidden h-16 w-20 place-items-center rounded-xl bg-canvas sm:grid"><TruckArt small={m.type === 'pickup'} /></div>
                      <div className="min-w-0">
                        <p className="flex items-center gap-1.5 font-bold">{m.name} <BadgeCheck size={18} className="text-brand" /></p>
                        <p className="mt-0.5 flex flex-wrap items-center gap-x-3 text-sm text-ink-500">
                          <span className="flex items-center gap-1"><Star size={14} className="fill-sun text-sun" /> {m.rating} ({m.reviews})</span>
                          <span>{m.vehicle}</span><span>In {m.at}</span>
                        </p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {m.enRoute && <span className="chip bg-sun-100 text-[#8a5a00]">Already going to {form.to} · −25%</span>}
                          {m.returnTrip && <span className="chip bg-sun-100 text-[#8a5a00]">Return trip · −25%</span>}
                          {m.toPickup > 0 && <span className="chip bg-canvas text-ink-500">{m.toPickup} km to pickup</span>}
                        </div>
                      </div>
                      <div className="flex items-center justify-between gap-4 sm:block sm:text-right">
                        <div><p className="text-xl font-extrabold whitespace-nowrap">{rwf(m.price)}</p><p className="flex items-center gap-1 text-sm text-ink-500 sm:justify-end"><Clock size={14} /> ~{Math.floor(m.hours)}h {Math.round((m.hours % 1) * 6) * 10}m</p></div>
                        <button onClick={() => setPicked(m)} className="btn-primary mt-0 h-10 sm:mt-3">Book</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs text-ink-300">Sample transporters and estimated prices.</p>
            </>
          )}
        </div>
      </div>

      <Modal open={!!picked} onClose={() => setPicked(null)} title="Confirm booking">
        {picked && (
          <>
            <div className="flex items-center gap-4 rounded-2xl bg-canvas p-4">
              <TruckArt small={picked.type === 'pickup'} />
              <div><p className="font-bold">{picked.name}</p><p className="text-sm text-ink-500">{picked.vehicle} · {picked.plate}</p></div>
            </div>
            <dl className="mt-5 space-y-3 text-sm">
              {[['Route', `${form.from} → ${form.to}`], ['Cargo', `${categories.find((c) => c.v === form.cat).l} · ${(+form.kg).toLocaleString()} kg`], ['Pickup', form.when === 'today' ? 'Today' : form.when === 'tomorrow' ? 'Tomorrow' : 'This week'], ['Payment', 'Mobile Money · on delivery']].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4"><dt className="text-ink-500">{k}</dt><dd className="text-right font-semibold">{v}</dd></div>
              ))}
              <div className="flex justify-between border-t border-line pt-3 text-base"><dt className="font-bold">Total</dt><dd className="font-extrabold">{rwf(picked.price)}</dd></div>
            </dl>
            <button onClick={confirm} className="btn-primary mt-6 h-12 w-full"><CircleCheck size={18} /> Confirm & track</button>
          </>
        )}
      </Modal>
    </>
  )
}
