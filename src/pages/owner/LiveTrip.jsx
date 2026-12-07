import { useEffect, useRef, useState } from 'react'
import { Radio, CircleCheck, Package, Phone, Navigation, MapPin } from 'lucide-react'
import TrackingMap from '../../components/TrackingMap'
import useTrip from '../../hooks/useTrip'
import { Avatar } from '../../components/ui'
import { routeFor, rwf } from '../../data/mock'

const stages = ['Go to pickup', 'Loading', 'On the road', 'Delivered']

export default function LiveTrip() {
  const route = routeFor('Kigali', 'Musanze')
  const [sharing, setSharing] = useState(true)
  const [stage, setStage] = useState(2)
  const [gps, setGps] = useState(null)
  const watch = useRef(null)
  const { position, travelled, progress, setProgress } = useTrip(route, { start: 0.46, speed: 0.006, running: sharing && stage === 2 })

  // Real GPS from this device when allowed; otherwise the simulated position is shown.
  useEffect(() => {
    if (!sharing || !navigator.geolocation) return
    try {
      watch.current = navigator.geolocation.watchPosition((p) => setGps([p.coords.latitude, p.coords.longitude]), () => setGps(null), { enableHighAccuracy: true })
    } catch { /* not allowed here */ }
    return () => watch.current != null && navigator.geolocation.clearWatch(watch.current)
  }, [sharing])

  useEffect(() => { if (progress >= 1 && stage === 2) setStage(3) }, [progress, stage])
  const next = () => { if (stage < 3) { const s = stage + 1; setStage(s); if (s === 3) setProgress(1) } }

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_380px]">
      <div className="card relative h-[420px] overflow-hidden sm:h-[560px] xl:h-[calc(100vh-8rem)]">
        <TrackingMap route={route} position={position} travelled={travelled} fromLabel="Kigali" toLabel="Musanze" />
        <div className="absolute left-4 top-4 z-[500] flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold shadow-card">
          <span className={`h-2.5 w-2.5 rounded-full ${sharing ? 'animate-pulse bg-emerald-500' : 'bg-ink-300'}`} />
          {sharing ? (gps ? 'Sharing device GPS' : 'Sharing live location') : 'Location paused'}
        </div>
      </div>

      <div className="space-y-5">
        <div className="card p-5">
          <div className="flex items-center justify-between">
            <div><p className="text-xs text-ink-500">Current trip</p><p className="text-lg font-extrabold">MV-24081</p></div>
            <p className="text-xl font-extrabold">{rwf(98000)}</p>
          </div>
          <div className="mt-4 space-y-2 text-sm">
            <p className="flex items-center gap-2"><MapPin size={16} className="text-navy" /> Kigali, Nyabugogo</p>
            <p className="flex items-center gap-2"><MapPin size={16} className="text-emerald-600" /> Musanze town</p>
            <p className="flex items-center gap-2 text-ink-500"><Package size={16} /> 100 bags of maize · 5,000 kg</p>
          </div>
          <div className="mt-4 flex items-center gap-3 rounded-2xl bg-canvas p-3">
            <Avatar name="Jean Paul Uwimana" className="h-10 w-10 text-sm" />
            <div className="flex-1"><p className="text-sm font-bold">Jean Paul Uwimana</p><p className="text-xs text-ink-500">Customer</p></div>
            <a href="tel:+250788000000" className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-500 text-white" aria-label="Call customer"><Phone size={16} /></a>
          </div>
        </div>

        <div className="card p-5">
          <h2 className="font-bold">Trip progress</h2>
          <ol className="mt-4 space-y-4">
            {stages.map((s, i) => (
              <li key={s} className="flex items-center gap-3">
                <span className={`grid h-8 w-8 place-items-center rounded-full text-sm font-bold ${i < stage || stage === 3 ? 'bg-emerald-500 text-white' : i === stage ? 'bg-brand text-white' : 'border-2 border-line text-ink-300'}`}>{i < stage || stage === 3 ? <CircleCheck size={16} /> : i + 1}</span>
                <span className={i <= stage ? 'font-semibold' : 'text-ink-500'}>{s}</span>
                {i === stage && stage === 2 && <span className="ml-auto text-sm font-bold text-brand">{Math.round(progress * 100)}%</span>}
              </li>
            ))}
          </ol>
          <button onClick={next} disabled={stage === 3} className={`mt-6 h-12 w-full ${stage === 3 ? 'btn bg-emerald-50 text-emerald-700' : 'btn-primary'}`}>
            {stage === 3 ? <><CircleCheck size={18} /> Delivered · payment released</> : stage === 2 ? 'Mark as delivered' : `Mark: ${stages[stage + 1]}`}
          </button>
          <button onClick={() => setSharing(!sharing)} className="btn-ghost mt-3 h-12 w-full">
            {sharing ? <><Radio size={18} /> Pause location sharing</> : <><Navigation size={18} /> Share live location</>}
          </button>
        </div>
      </div>
    </div>
  )
}
