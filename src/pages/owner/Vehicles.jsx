import { useState } from 'react'
import { Plus, MapPin, User, Truck } from 'lucide-react'
import { PageHeader, Status, Modal } from '../../components/ui'
import { ownerVehicles } from '../../data/mock'

export default function Vehicles() {
  const [list, setList] = useState(ownerVehicles)
  const [open, setOpen] = useState(false)
  const [f, setF] = useState({ name: '', plate: '', type: 'Medium truck', cap: '' })
  const add = (e) => {
    e.preventDefault()
    if (!f.plate || !f.cap) return
    setList([...list, { id: 'v' + Date.now(), name: f.name || f.type, plate: f.plate.toUpperCase(), type: f.type, cap: +f.cap, status: 'Available', location: 'Kigali', driver: '—', util: 0 }])
    setOpen(false); setF({ name: '', plate: '', type: 'Medium truck', cap: '' })
  }
  return (
    <>
      <PageHeader title="My fleet" subtitle={`${list.length} vehicles registered`} action={<button onClick={() => setOpen(true)} className="btn-primary"><Plus size={18} /> Add vehicle</button>} />
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {list.map((v) => (
          <div key={v.id} className="card overflow-hidden">
            <div className="relative grid h-36 place-items-center bg-gradient-to-br from-brand-50 to-white">
              <div className="absolute right-4 top-4"><Status>{v.status}</Status></div>
              <svg width="130" height="70" viewBox="0 0 150 80" aria-hidden="true">
                <ellipse cx="75" cy="74" rx="66" ry="5" fill="#0B2350" opacity=".08" />
                <rect x="6" y={v.type === 'Pickup' ? 30 : 14} width="92" height={v.type === 'Pickup' ? 30 : 46} rx="6" fill="#1557E0" />
                <path d="M98 28h24l18 18v14H98z" fill="#0B2350" /><path d="M104 33h16l11 11h-27z" fill="#BFD6FF" />
                <circle cx="34" cy="64" r="10" fill="#0C1B3A" /><circle cx="118" cy="64" r="10" fill="#0C1B3A" />
              </svg>
            </div>
            <div className="p-5">
              <div className="flex items-baseline justify-between"><p className="text-lg font-extrabold">{v.plate}</p><p className="text-sm text-ink-500">{(v.cap / 1000).toFixed(1)} t</p></div>
              <p className="text-sm text-ink-500">{v.name} · {v.type}</p>
              <div className="mt-4 space-y-2 text-sm">
                <p className="flex items-center gap-2 text-ink-500"><MapPin size={15} /> {v.location}</p>
                <p className="flex items-center gap-2 text-ink-500"><User size={15} /> {v.driver}</p>
              </div>
              <div className="mt-4">
                <div className="flex justify-between text-xs"><span className="text-ink-500">Utilisation (30 days)</span><span className="font-bold">{v.util}%</span></div>
                <div className="mt-1.5 h-2 rounded-full bg-canvas"><div className="h-2 rounded-full bg-brand" style={{ width: `${v.util}%` }} /></div>
              </div>
            </div>
          </div>
        ))}
        <button onClick={() => setOpen(true)} className="grid min-h-[300px] place-items-center rounded-2xl border-2 border-dashed border-line text-ink-500 transition hover:border-brand hover:text-brand">
          <span className="flex flex-col items-center gap-3"><span className="grid h-14 w-14 place-items-center rounded-2xl bg-canvas"><Plus size={26} /></span><span className="font-semibold">Register a vehicle</span></span>
        </button>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Add vehicle">
        <form onSubmit={add} className="space-y-4">
          <div><label className="label" htmlFor="vn">Make & model</label><input id="vn" className="input" placeholder="Isuzu FVR" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label" htmlFor="vp">Plate number</label><input id="vp" className="input uppercase" placeholder="RAC 123 A" value={f.plate} onChange={(e) => setF({ ...f, plate: e.target.value })} required /></div>
            <div><label className="label" htmlFor="vc">Capacity (kg)</label><input id="vc" inputMode="numeric" className="input" placeholder="5000" value={f.cap} onChange={(e) => setF({ ...f, cap: e.target.value.replace(/\D/g, '') })} required /></div>
          </div>
          <div><label className="label" htmlFor="vt">Type</label>
            <select id="vt" className="input" value={f.type} onChange={(e) => setF({ ...f, type: e.target.value })}>{['Pickup', 'Van', 'Medium truck', 'Heavy truck', 'Trailer'].map((t) => <option key={t}>{t}</option>)}</select></div>
          <div><label className="label" htmlFor="vd">Documents</label><input id="vd" type="file" multiple className="block w-full text-sm text-ink-500 file:mr-3 file:h-10 file:rounded-lg file:border-0 file:bg-brand-50 file:px-4 file:font-semibold file:text-brand" /><p className="mt-1 text-xs text-ink-500">Registration, insurance, inspection.</p></div>
          <button className="btn-primary h-12 w-full"><Truck size={18} /> Save vehicle</button>
        </form>
      </Modal>
    </>
  )
}
