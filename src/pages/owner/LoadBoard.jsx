import { useState } from 'react'
import { MapPin, Calendar, Weight, Sparkles, CircleCheck, ArrowRight } from 'lucide-react'
import { PageHeader, Segmented } from '../../components/ui'
import { loadBoard, rwf } from '../../data/mock'

export default function LoadBoard() {
  const [tab, setTab] = useState('all')
  const [accepted, setAccepted] = useState({})
  const list = loadBoard.filter((l) => tab === 'all' || (tab === 'return' ? l.returnMatch : l.from === 'Kigali'))
  return (
    <>
      <PageHeader title="Load board" subtitle="Cargo waiting for a vehicle like yours." />
      <Segmented value={tab} onChange={setTab} options={[{ value: 'all', label: 'All loads' }, { value: 'return', label: 'Return trips' }, { value: 'near', label: 'Near me' }]} />
      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        {list.map((l) => (
          <div key={l.id} className={`card p-5 ${l.returnMatch ? 'ring-2 ring-sun' : ''}`}>
            <div className="flex items-start justify-between gap-3">
              <div>
                {l.returnMatch && <span className="chip mb-2 bg-sun-100 text-[#8a5a00]"><Sparkles size={12} /> Fits your return trip</span>}
                <p className="flex flex-wrap items-center gap-2 text-lg font-bold">{l.from} <ArrowRight size={18} className="text-ink-300" /> {l.to}</p>
                <p className="text-sm text-ink-500">{l.cargo} · {l.customer}</p>
              </div>
              <div className="text-right"><p className="text-xl font-extrabold whitespace-nowrap">{rwf(l.budget)}</p><p className="text-xs text-ink-500">{l.km} km</p></div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 text-sm">
              <span className="chip bg-canvas py-1.5 text-ink-500"><Weight size={14} /> {l.kg.toLocaleString()} kg</span>
              <span className="chip bg-canvas py-1.5 text-ink-500"><Calendar size={14} /> {l.when}</span>
              <span className="chip bg-canvas py-1.5 text-ink-500"><MapPin size={14} /> {l.id}</span>
            </div>
            <div className="mt-5 flex gap-3">
              {accepted[l.id] ? (
                <span className="btn flex-1 bg-emerald-50 text-emerald-700"><CircleCheck size={18} /> Accepted — customer notified</span>
              ) : (
                <>
                  <button onClick={() => setAccepted({ ...accepted, [l.id]: true })} className="btn-primary flex-1">Accept</button>
                  <button className="btn-ghost">Counter-offer</button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-ink-300">Sample loads for the demo.</p>
    </>
  )
}
