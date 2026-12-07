import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Package, Navigation, PackagePlus } from 'lucide-react'
import { PageHeader, Segmented, Status } from '../../components/ui'
import { customerBookings, rwf } from '../../data/mock'

export default function Bookings() {
  const [tab, setTab] = useState('all')
  const list = customerBookings.filter((b) => tab === 'all' || (tab === 'active' ? b.status !== 'Delivered' : b.status === 'Delivered'))
  return (
    <>
      <PageHeader title="My bookings" subtitle="Every shipment in one place." action={<Link to="/customer/request" className="btn-primary"><PackagePlus size={18} /> New</Link>} />
      <Segmented value={tab} onChange={setTab} options={[{ value: 'all', label: 'All' }, { value: 'active', label: 'Active' }, { value: 'done', label: 'Delivered' }]} />
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {list.map((b) => (
          <div key={b.id} className="card p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand"><Package size={20} /></span>
                <div><p className="font-bold">{b.id}</p><p className="text-sm text-ink-500">{b.date}</p></div>
              </div>
              <Status>{b.status}</Status>
            </div>
            <div className="mt-5 flex items-center gap-3">
              <div className="flex flex-col items-center self-stretch py-1"><span className="h-3 w-3 rounded-full border-[3px] border-navy" /><span className="w-px flex-1 border-l-2 border-dashed border-line" /><span className="h-3 w-3 rounded-full bg-emerald-500" /></div>
              <div className="flex-1 space-y-3"><p className="font-semibold">{b.from}</p><p className="font-semibold">{b.to}</p></div>
              <div className="text-right"><p className="text-sm text-ink-500">{b.cargo}</p><p className="text-sm text-ink-500">{b.kg.toLocaleString()} kg</p></div>
            </div>
            {b.status === 'In transit' && <div className="mt-4 h-2 rounded-full bg-canvas"><div className="h-2 rounded-full bg-brand" style={{ width: `${b.progress * 100}%` }} /></div>}
            <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
              <div><p className="text-xs text-ink-500">{b.transporter}</p><p className="font-extrabold">{rwf(b.price)}</p></div>
              {b.status !== 'Delivered' ? <Link to={`/customer/track/${b.id}`} className="btn-ghost h-10 text-sm"><Navigation size={16} /> Track</Link> : <button className="btn-ghost h-10 text-sm">Rebook</button>}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
