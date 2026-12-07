import { Link } from 'react-router-dom'
import { Package, Truck, CircleCheck, Wallet, ArrowRight, Phone, MessageSquare, PackagePlus, Sparkles } from 'lucide-react'
import { StatCard, Status, Avatar } from '../../components/ui'
import TrackingMap from '../../components/TrackingMap'
import useTrip from '../../hooks/useTrip'
import { customerBookings, routeFor, rwf } from '../../data/mock'

export default function CustomerHome() {
  const live = customerBookings[0]
  const route = routeFor(live.from, live.to)
  const { position, travelled, progress } = useTrip(route, { start: live.progress, speed: 0.003 })
  const minsLeft = Math.max(0, Math.round((1 - progress) * 130))

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-ink-500">Good morning,</p>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Jean Paul 👋</h1>
        </div>
        <Link to="/customer/request" className="btn-primary"><PackagePlus size={18} /> Ship cargo</Link>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={Package} label="Active bookings" value="2" />
        <StatCard icon={Truck} label="In transit" value="1" tone="sun" />
        <StatCard icon={CircleCheck} label="Delivered" value="14" tone="green" />
        <StatCard icon={Wallet} label="Saved with return trips" value="RWF 46k" tone="navy" hint="+12%" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <div className="card overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4">
            <div className="flex items-center gap-3">
              <span className="relative flex h-3 w-3"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" /><span className="relative h-3 w-3 rounded-full bg-brand" /></span>
              <h2 className="font-bold">Live shipment · {live.id}</h2>
            </div>
            <Link to={`/customer/track/${live.id}`} className="text-sm font-semibold text-brand">Full screen →</Link>
          </div>
          <div className="relative h-[320px] sm:h-[380px]">
            <TrackingMap route={route} position={position} travelled={travelled} fromLabel={live.from} toLabel={live.to} />
          </div>
          <div className="grid gap-4 p-5 sm:grid-cols-[1fr_auto] sm:items-center">
            <div className="flex items-center gap-4">
              <Avatar name={live.driver} className="h-12 w-12" />
              <div>
                <p className="font-bold">{live.driver} · {live.plate}</p>
                <p className="text-sm text-ink-500">{live.transporter}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="mr-2 text-right"><p className="text-xs text-ink-500">Arriving in</p><p className="text-xl font-extrabold">{minsLeft >= 60 ? `${Math.floor(minsLeft / 60)}h ${minsLeft % 60}m` : `${minsLeft} min`}</p></div>
              <a href="tel:+250788000000" className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-50 text-emerald-600" aria-label="Call driver"><Phone size={20} /></a>
              <Link to="/customer/assistant" className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand" aria-label="Message"><MessageSquare size={20} /></Link>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="relative overflow-hidden rounded-2xl bg-navy p-6 text-white">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand/50 blur-2xl" />
            <p className="relative flex items-center gap-2 text-sm font-semibold text-sun"><Sparkles size={16} /> AI tip</p>
            <p className="relative mt-3 text-lg font-bold leading-snug">A truck returns from Huye to Kigali tomorrow with 3 t free.</p>
            <p className="relative mt-1 text-sm text-white/65">Book it for your next load and save about 25%.</p>
            <Link to="/customer/request?from=Huye&to=Kigali&kg=2000" className="btn-sun relative mt-5 h-10 text-sm">See offer <ArrowRight size={16} /></Link>
          </div>

          <div className="card">
            <div className="flex items-center justify-between px-5 pt-5"><h2 className="font-bold">Recent bookings</h2><Link to="/customer/bookings" className="text-sm font-semibold text-brand">View all</Link></div>
            <ul className="divide-y divide-line">
              {customerBookings.slice(1).map((b) => (
                <li key={b.id} className="flex items-center gap-3 px-5 py-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-canvas"><Package size={18} className="text-ink-500" /></span>
                  <div className="min-w-0 flex-1"><p className="truncate font-semibold">{b.from} → {b.to}</p><p className="truncate text-sm text-ink-500">{b.cargo} · {b.date}</p></div>
                  <div className="text-right"><Status>{b.status}</Status><p className="mt-1 text-sm font-semibold whitespace-nowrap">{rwf(b.price)}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}
