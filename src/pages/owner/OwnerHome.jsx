import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Wallet, Route, Gauge, Star, Sparkles, ArrowRight, Truck, MapPin, CircleCheck } from 'lucide-react'
import { StatCard, Status } from '../../components/ui'
import TrackingMap from '../../components/TrackingMap'
import useTrip from '../../hooks/useTrip'
import { weeklyEarnings, ownerVehicles, routeFor, rwf } from '../../data/mock'

export default function OwnerHome() {
  const [accepted, setAccepted] = useState(false)
  const route = routeFor('Kigali', 'Musanze')
  const { position, travelled, progress } = useTrip(route, { start: 0.46, speed: 0.003 })
  const max = Math.max(...weeklyEarnings.map((d) => d.v))
  const total = weeklyEarnings.reduce((s, d) => s + d.v, 0)

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div><p className="text-ink-500">Welcome back,</p><h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Northern Line Transport</h1></div>
        <Link to="/owner/loads" className="btn-primary">Find loads <ArrowRight size={18} /></Link>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={Wallet} label="Earned this week" value={`RWF ${(total / 1000).toFixed(2)}M`} hint="+18%" />
        <StatCard icon={Route} label="Trips completed" value="23" tone="green" />
        <StatCard icon={Gauge} label="Fleet utilisation" value="72%" tone="sun" />
        <StatCard icon={Star} label="Rating" value="4.8" tone="navy" />
      </div>

      {/* AI return-load suggestion */}
      <div className="relative mt-6 overflow-hidden rounded-2xl bg-gradient-to-r from-navy to-brand p-6 text-white">
        <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-sun/20 blur-2xl" />
        <div className="relative flex flex-wrap items-center gap-6">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/15"><Sparkles size={26} className="text-sun" /></span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-sun">Return load found</p>
            <p className="mt-1 text-lg font-bold">6 t of potatoes · Musanze → Kigali · today 15:00</p>
            <p className="text-sm text-white/70">Your RAC 903 A arrives in Musanze at 14:10 — don't drive back empty.</p>
          </div>
          <div className="flex items-center gap-4">
            <p className="text-2xl font-extrabold whitespace-nowrap">{rwf(105000)}</p>
            <button onClick={() => setAccepted(true)} disabled={accepted} className={accepted ? 'btn bg-emerald-500 text-white' : 'btn-sun'}>{accepted ? <><CircleCheck size={18} /> Accepted</> : 'Accept load'}</button>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.3fr_1fr]">
        <div className="card overflow-hidden">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <h2 className="font-bold">Active trip · RAC 903 A</h2>
            <Link to="/owner/trip" className="text-sm font-semibold text-brand">Open trip →</Link>
          </div>
          <div className="h-[300px]"><TrackingMap route={route} position={position} travelled={travelled} fromLabel="Kigali" toLabel="Musanze" /></div>
          <div className="flex items-center gap-4 p-5">
            <div className="flex-1"><div className="h-2 rounded-full bg-canvas"><div className="h-2 rounded-full bg-brand" style={{ width: `${progress * 100}%` }} /></div></div>
            <span className="text-sm font-bold">{Math.round(progress * 100)}%</span>
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between"><h2 className="font-bold">Earnings</h2><span className="chip bg-canvas text-ink-500">This week · RWF thousands</span></div>
          <div className="mt-6 flex h-52 items-end gap-3">
            {weeklyEarnings.map((d) => (
              <div key={d.d} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                <span className="text-xs font-semibold text-ink-500">{d.v}</span>
                <div className={`w-full rounded-lg ${d.v === max ? 'bg-brand' : 'bg-brand-100'}`} style={{ height: `${(d.v / max) * 80}%` }} />
                <span className="text-xs text-ink-500">{d.d}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card mt-6">
        <div className="flex items-center justify-between px-5 pt-5"><h2 className="font-bold">Fleet status</h2><Link to="/owner/vehicles" className="text-sm font-semibold text-brand">Manage</Link></div>
        <ul className="divide-y divide-line">
          {ownerVehicles.map((v) => (
            <li key={v.id} className="flex flex-wrap items-center gap-4 px-5 py-4">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-canvas"><Truck size={20} className="text-navy" /></span>
              <div className="min-w-[140px] flex-1"><p className="font-bold">{v.plate}</p><p className="text-sm text-ink-500">{v.name} · {(v.cap / 1000).toFixed(1)} t</p></div>
              <p className="hidden items-center gap-1 text-sm text-ink-500 md:flex"><MapPin size={14} /> {v.location}</p>
              <Status>{v.status}</Status>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
