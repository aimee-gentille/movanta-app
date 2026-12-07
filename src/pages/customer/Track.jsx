import { useMemo } from 'react'
import { useLocation, useParams, Link } from 'react-router-dom'
import { Phone, MessageSquare, CircleCheck, Package, ShieldCheck, ArrowLeft, Star } from 'lucide-react'
import TrackingMap from '../../components/TrackingMap'
import useTrip from '../../hooks/useTrip'
import { Avatar } from '../../components/ui'
import { customerBookings, routeFor, rwf, distanceKm } from '../../data/mock'

export default function Track() {
  const { id } = useParams()
  const { state } = useLocation()
  const b = state?.booking || customerBookings.find((x) => x.id === id) || customerBookings[0]
  const route = routeFor(b.from, b.to)
  const { position, travelled, progress } = useTrip(route, { start: b.progress, speed: 0.006 })
  const km = distanceKm(b.from, b.to)
  const steps = [
    { t: 'Booking confirmed', at: -1 },
    { t: 'Picked up', at: 0.02 },
    { t: 'In transit', at: 0.1 },
    { t: 'Delivered', at: 1 },
  ]
  const pad = useMemo(() => (window.innerWidth < 640 ? { paddingTopLeft: [30, 140], paddingBottomRight: [30, Math.round(window.innerHeight * 0.5)] } : { paddingTopLeft: [430, 90], paddingBottomRight: [40, 40] }), [])
  const mins = Math.round((1 - progress) * km * 1.4)

  return (
    <div className="-mx-4 -mt-6 sm:-mx-8 lg:mx-0 lg:mt-0">
      <div className="relative h-[calc(100vh-4rem-64px)] min-h-[560px] overflow-hidden lg:h-[calc(100vh-7rem)] lg:rounded-3xl lg:border lg:border-line">
        <TrackingMap route={route} position={position} travelled={travelled} fromLabel={b.from} toLabel={b.to} zoomControl={false} pad={pad} />

        <Link to="/customer/bookings" className="absolute left-4 top-4 z-[500] btn-ghost h-10 shadow-card"><ArrowLeft size={18} /> Bookings</Link>
        <div className="absolute right-4 top-4 z-[500] rounded-2xl bg-white px-4 py-3 text-right shadow-card">
          <p className="text-xs text-ink-500">{progress >= 1 ? 'Status' : 'Arriving in'}</p>
          <p className="text-xl font-extrabold">{progress >= 1 ? 'Delivered' : mins >= 60 ? `${Math.floor(mins / 60)}h ${mins % 60}m` : `${mins} min`}</p>
        </div>

        {/* Bottom sheet on mobile, side panel on desktop */}
        <div className="absolute inset-x-0 bottom-0 z-[500] max-h-[55%] overflow-y-auto rounded-t-3xl bg-white p-5 shadow-lift sm:inset-x-auto sm:bottom-4 sm:left-4 sm:w-[380px] sm:max-h-[calc(100%-6rem)] sm:rounded-3xl">
          <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-line sm:hidden" />
          <div className="flex items-center justify-between">
            <div><p className="text-xs text-ink-500">Shipment</p><p className="font-extrabold">{b.id}</p></div>
            <span className="chip bg-brand-50 text-brand">{Math.round(progress * 100)}% complete</span>
          </div>
          <div className="mt-3 h-2 rounded-full bg-canvas"><div className="h-2 rounded-full bg-brand transition-all duration-700" style={{ width: `${progress * 100}%` }} /></div>

          <div className="mt-5 flex items-center gap-3 rounded-2xl bg-canvas p-3">
            <Avatar name={b.driver} className="h-12 w-12" />
            <div className="min-w-0 flex-1">
              <p className="truncate font-bold">{b.driver}</p>
              <p className="flex items-center gap-1 text-sm text-ink-500"><Star size={13} className="fill-sun text-sun" /> 4.8 · {b.plate}</p>
            </div>
            <a href="tel:+250788000000" className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-500 text-white" aria-label="Call driver"><Phone size={18} /></a>
            <Link to="/customer/assistant" className="grid h-11 w-11 place-items-center rounded-xl bg-brand text-white" aria-label="Message driver"><MessageSquare size={18} /></Link>
          </div>

          <ol className="mt-5 space-y-4">
            {steps.map((s, i) => {
              const done = progress >= s.at && (s.at < 1 || progress >= 1)
              return (
                <li key={s.t} className="flex items-center gap-3">
                  <span className={`grid h-8 w-8 place-items-center rounded-full ${done ? 'bg-emerald-500 text-white' : 'border-2 border-line text-ink-300'}`}>{done ? <CircleCheck size={16} /> : i + 1}</span>
                  <span className={done ? 'font-semibold' : 'text-ink-500'}>{s.t}</span>
                </li>
              )
            })}
          </ol>

          <div className="mt-5 grid grid-cols-2 gap-3 border-t border-line pt-4 text-sm">
            <div><p className="text-ink-500">Route</p><p className="font-semibold">{b.from} → {b.to}</p></div>
            <div><p className="text-ink-500">Distance</p><p className="font-semibold">{km} km</p></div>
            <div><p className="text-ink-500">Cargo</p><p className="flex items-center gap-1 font-semibold"><Package size={14} /> {b.cargo}</p></div>
            <div><p className="text-ink-500">Total</p><p className="font-semibold">{rwf(b.price)}</p></div>
          </div>
          <p className="mt-4 flex items-center gap-2 text-xs text-ink-500"><ShieldCheck size={14} className="text-emerald-600" /> Insured trip · verified driver</p>
        </div>
      </div>
    </div>
  )
}
