import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight, MapPin, Menu, X, Sparkles, Route, Banknote, ArrowLeftRight, TrendingUp, Bot,
  PackagePlus, Navigation, ShieldCheck, Smartphone, Star, Wheat, Building2, HardHat, Sofa, Boxes,
  Truck, CircleCheck, Clock,
} from 'lucide-react'
import Logo from '../components/Logo'
import TrackingMap from '../components/TrackingMap'
import useTrip from '../hooks/useTrip'
import { routeFor, towns } from '../data/mock'

/* ---------- Navbar ---------- */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20)
    on(); window.addEventListener('scroll', on)
    return () => window.removeEventListener('scroll', on)
  }, [])
  const links = [['#how', 'How it works'], ['#features', 'Features'], ['#tracking', 'Tracking'], ['#owners', 'For owners']]
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition ${scrolled || open ? 'bg-navy/95 backdrop-blur shadow-lg' : 'bg-transparent'}`}>
      <div className="container-x flex h-[72px] items-center gap-8 px-5 sm:px-8">
        <Link to="/"><Logo light /></Link>
        <nav className="ml-auto hidden items-center gap-8 md:flex">
          {links.map(([h, l]) => <a key={h} href={h} onClick={(e) => { e.preventDefault(); document.querySelector(h)?.scrollIntoView({ behavior: 'smooth' }) }} className="text-[15px] font-medium text-white/75 hover:text-white">{l}</a>)}
        </nav>
        <div className="ml-auto hidden items-center gap-3 md:ml-0 md:flex">
          <Link to="/login" className="btn text-white hover:bg-white/10">Log in</Link>
          <Link to="/register" className="btn-sun">Get started</Link>
        </div>
        <button className="ml-auto grid h-11 w-11 place-items-center rounded-xl text-white md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="border-t border-white/10 px-5 pb-6 md:hidden">
          {links.map(([h, l]) => <a key={h} href={h} onClick={(e) => { e.preventDefault(); setOpen(false); document.querySelector(h)?.scrollIntoView({ behavior: 'smooth' }) }} className="block py-3 text-lg font-medium text-white/85">{l}</a>)}
          <div className="mt-4 grid grid-cols-2 gap-3">
            <Link to="/login" className="btn-outline-light">Log in</Link>
            <Link to="/register" className="btn-sun">Get started</Link>
          </div>
        </div>
      )}
    </header>
  )
}

/* ---------- Hero visual: illustrated live map ---------- */
function HeroVisual() {
  const road = 'M40 330 C120 300 150 220 230 210 S330 150 380 120 S460 60 500 50'
  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#0E2C63] shadow-lift">
        <svg viewBox="0 0 540 380" className="block w-full" aria-label="Truck moving along a route from Kigali to Musanze">
          <defs>
            <pattern id="grid" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M36 0H0V36" fill="none" stroke="rgba(255,255,255,.05)" /></pattern>
            <linearGradient id="hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1A4A9C" /><stop offset="1" stopColor="#0E2C63" /></linearGradient>
          </defs>
          <rect width="540" height="380" fill="url(#grid)" />
          <path d="M0 300 C90 250 170 290 260 260 S420 210 540 240 V380 H0z" fill="url(#hill)" opacity=".7" />
          <path d="M0 200 C100 160 160 190 250 170 S420 110 540 130" fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="14" strokeLinecap="round" />
          <path d="M60 40 C120 120 90 220 160 380" fill="none" stroke="rgba(255,255,255,.07)" strokeWidth="10" strokeLinecap="round" />
          <path d={road} fill="none" stroke="rgba(255,255,255,.14)" strokeWidth="16" strokeLinecap="round" />
          <path d={road} fill="none" stroke="#F9C22E" strokeWidth="4" strokeLinecap="round" strokeDasharray="2 12" />
          <path d={road} fill="none" stroke="#3B7BFF" strokeWidth="5" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset="1">
            <animate attributeName="stroke-dashoffset" values="1;0.25;1" dur="10s" repeatCount="indefinite" keyTimes="0;0.85;1" />
          </path>
          <g>
            <circle r="20" fill="rgba(59,123,255,.25)"><animate attributeName="r" values="14;26;14" dur="2s" repeatCount="indefinite" /></circle>
            <circle r="13" fill="#1557E0" stroke="#fff" strokeWidth="3" />
            <path d="M-6 -3h7v6h-7z M1 -1h3l2 2v2h-5z" fill="#fff" />
            <animateMotion dur="10s" repeatCount="indefinite" path={road} keyPoints="0;0.75;0" keyTimes="0;0.85;1" calcMode="linear" />
          </g>
          <g transform="translate(40 330)"><circle r="9" fill="#fff" /><circle r="4" fill="#0B2350" /></g>
          <g transform="translate(500 50)"><circle r="16" fill="rgba(249,194,46,.25)" /><circle r="9" fill="#F9C22E" /></g>
          <text x="58" y="358" fill="#fff" fontSize="14" fontWeight="700">Kigali</text>
          <text x="430" y="40" fill="#fff" fontSize="14" fontWeight="700">Musanze</text>
        </svg>
      </div>

      {/* floating cards */}
      <div className="absolute -left-3 sm:-left-10 top-8 w-[230px] animate-float rounded-2xl bg-white p-4 text-ink shadow-lift">
        <div className="flex items-center gap-2 text-xs font-bold text-emerald-600"><Sparkles size={14} /> AI match · return trip</div>
        <p className="mt-2 font-bold leading-snug">Truck heading north with 4 t free</p>
        <div className="mt-3 flex items-center justify-between text-sm">
          <span className="text-ink-500">Save 25%</span><span className="font-extrabold">RWF 74,000</span>
        </div>
      </div>
      <div className="absolute -right-2 sm:-right-6 bottom-6 w-[220px] rounded-2xl bg-white p-4 text-ink shadow-lift [animation-delay:1.2s] animate-float">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand"><Clock size={20} /></span>
          <div><p className="text-xs text-ink-500">Arriving in</p><p className="text-lg font-extrabold">32 min</p></div>
        </div>
        <div className="mt-3 h-2 rounded-full bg-canvas"><div className="h-2 w-3/4 rounded-full bg-brand" /></div>
      </div>
    </div>
  )
}

/* ---------- Hero ---------- */
function Hero() {
  const navigate = useNavigate()
  const [q, setQ] = useState({ from: 'Kigali', to: 'Musanze', kg: '' })
  const go = (e) => { e.preventDefault(); navigate(`/customer/request?from=${q.from}&to=${q.to}&kg=${q.kg || 1000}`) }
  return (
    <section className="relative overflow-hidden bg-navy pt-[72px] text-white">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-brand/40 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-20 h-[420px] w-[420px] rounded-full bg-sun/10 blur-[120px]" />
      <div className="container-x relative grid items-center gap-14 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:py-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-sm font-medium text-white/85"><Sparkles size={15} className="text-sun" /> AI-powered cargo matching · Rwanda</span>
          <h1 className="mt-6 text-[44px] font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-[68px]">
            Every load.<br />The <span className="text-sun">right truck.</span>
          </h1>
          <p className="mt-5 max-w-md text-lg text-white/70">Book trusted transport in minutes. Fill empty trips. Track every kilometre.</p>

          <form onSubmit={go} className="mt-9 grid gap-2 rounded-2xl bg-white p-2 text-ink shadow-lift sm:grid-cols-[1fr_1fr_.8fr_auto]">
            {[['from', 'From'], ['to', 'To']].map(([k, l]) => (
              <label key={k} className="flex items-center gap-2 rounded-xl px-3 py-2 hover:bg-canvas">
                <MapPin size={18} className={k === 'from' ? 'text-navy' : 'text-emerald-600'} />
                <span className="flex-1"><span className="block text-[11px] font-semibold text-ink-500">{l}</span>
                  <select value={q[k]} onChange={(e) => setQ({ ...q, [k]: e.target.value })} className="w-full bg-transparent font-semibold outline-none">
                    {Object.keys(towns).map((t) => <option key={t}>{t}</option>)}
                  </select></span>
              </label>
            ))}
            <label className="flex items-center gap-2 rounded-xl px-3 py-2 hover:bg-canvas">
              <Boxes size={18} className="text-brand" />
              <span className="flex-1"><span className="block text-[11px] font-semibold text-ink-500">Weight (kg)</span>
                <input inputMode="numeric" value={q.kg} onChange={(e) => setQ({ ...q, kg: e.target.value.replace(/\D/g, '') })} placeholder="1,000" className="w-full bg-transparent font-semibold outline-none" /></span>
            </label>
            <button className="btn-primary h-auto min-h-[52px]">Find transport <ArrowRight size={18} /></button>
          </form>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/70">
            <span className="flex items-center gap-2"><ShieldCheck size={18} className="text-sun" /> Verified transporters</span>
            <span className="flex items-center gap-2"><Smartphone size={18} className="text-sun" /> Mobile Money</span>
            <span className="flex items-center gap-2"><Navigation size={18} className="text-sun" /> Live GPS tracking</span>
          </div>
        </div>
        <HeroVisual />
      </div>
    </section>
  )
}

/* ---------- Built for ---------- */
function BuiltFor() {
  const items = [[Wheat, 'Farmers'], [Building2, 'Businesses'], [HardHat, 'Construction'], [Sofa, 'Home movers'], [Boxes, 'Traders']]
  return (
    <section className="border-b border-line bg-white px-5 py-8 sm:px-8">
      <div className="container-x flex flex-wrap items-center justify-center gap-x-10 gap-y-4 sm:justify-between">
        <span className="text-sm font-semibold text-ink-500">Built for</span>
        {items.map(([Icon, l]) => <span key={l} className="flex items-center gap-2 text-lg font-bold text-ink/70"><Icon size={22} className="text-brand" /> {l}</span>)}
      </div>
    </section>
  )
}

/* ---------- Two sides ---------- */
function TwoSides() {
  const sides = [
    { id: 'shippers', tone: 'bg-brand', icon: PackagePlus, title: 'Ship cargo', head: 'Move goods without the phone calls', points: ['Instant AI matches', 'Upfront fair prices', 'Live delivery tracking'], cta: ['Ship now', '/register'] },
    { id: 'owners', tone: 'bg-navy', icon: Truck, title: 'Drive & earn', head: 'Never drive home empty again', points: ['Loads on your route', 'Return-trip cargo', 'Fast Mobile Money payouts'], cta: ['Register vehicle', '/register?role=owner'] },
  ]
  return (
    <section className="section bg-white" id="owners">
      <div className="container-x">
        <div className="max-w-2xl"><span className="eyebrow">One platform</span><h2 className="h2 mt-4">Two sides of the road, finally connected.</h2></div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {sides.map((s) => (
            <div key={s.id} id={s.id} className={`group relative overflow-hidden rounded-[28px] ${s.tone} p-8 text-white sm:p-10`}>
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 transition group-hover:scale-110" />
              <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-white/15"><s.icon size={28} /></span>
              <p className="relative mt-8 text-sm font-semibold uppercase tracking-wider text-white/60">{s.title}</p>
              <h3 className="relative mt-2 text-3xl font-extrabold leading-tight">{s.head}</h3>
              <ul className="relative mt-6 space-y-3">
                {s.points.map((p) => <li key={p} className="flex items-center gap-3 text-white/90"><CircleCheck size={20} className="text-sun" /> {p}</li>)}
              </ul>
              <Link to={s.cta[1]} className="btn-sun relative mt-8">{s.cta[0]} <ArrowRight size={18} /></Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- How it works ---------- */
function HowItWorks() {
  const steps = [
    { icon: PackagePlus, t: 'Post your load', d: 'Cargo, route, weight. 30 seconds.' },
    { icon: Sparkles, t: 'Get matched', d: 'AI ranks the best vehicles and prices.' },
    { icon: Navigation, t: 'Track & pay', d: 'Follow it live. Pay on delivery.' },
  ]
  return (
    <section id="how" className="section bg-canvas">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center"><span className="eyebrow">How it works</span><h2 className="h2 mt-4">Booked in three steps.</h2></div>
        <div className="relative mt-14 grid gap-6 md:grid-cols-3">
          <div className="absolute left-[16%] right-[16%] top-12 hidden border-t-2 border-dashed border-brand/25 md:block" />
          {steps.map((s, i) => (
            <div key={s.t} className="relative text-center">
              <div className="relative mx-auto grid h-24 w-24 place-items-center rounded-[28px] bg-white shadow-card">
                <s.icon size={36} className="text-brand" />
                <span className="absolute -right-2 -top-2 grid h-8 w-8 place-items-center rounded-full bg-sun text-sm font-extrabold text-navy">{i + 1}</span>
              </div>
              <h3 className="mt-6 text-xl font-bold">{s.t}</h3>
              <p className="mt-2 text-ink-500">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- AI features (bento) ---------- */
function Features() {
  const f = [
    { icon: Sparkles, t: 'Smart matching', d: 'Capacity, location and route — matched in seconds.', big: true },
    { icon: ArrowLeftRight, t: 'Zero empty trips', d: 'Return loads found automatically.' },
    { icon: Banknote, t: 'Fair pricing', d: 'Instant estimates. No haggling.' },
    { icon: Route, t: 'Route optimisation', d: 'Shared loads, shorter routes.' },
    { icon: TrendingUp, t: 'Demand forecast', d: 'Know where loads will be.' },
    { icon: Bot, t: 'AI assistant', d: 'Book by chat or voice — Kinyarwanda, English, French.', big: true },
  ]
  return (
    <section id="features" className="section bg-white">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl"><span className="eyebrow">Powered by AI</span><h2 className="h2 mt-4">Smarter than a phone book.</h2></div>
          <Link to="/register" className="btn-ghost">Try it free <ArrowRight size={18} /></Link>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {f.map((x) => (
            <div key={x.t} className={`group rounded-3xl border border-line p-7 transition hover:-translate-y-1 hover:shadow-card ${x.big ? 'lg:col-span-2 bg-gradient-to-br from-brand-50 to-white' : 'bg-white'}`}>
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-navy text-sun transition group-hover:bg-brand group-hover:text-white"><x.icon size={24} /></span>
              <h3 className="mt-6 text-xl font-bold">{x.t}</h3>
              <p className="mt-2 text-ink-500">{x.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Live tracking showcase ---------- */
function TrackingShowcase() {
  const route = routeFor('Kigali', 'Musanze')
  const { position, travelled, progress } = useTrip(route, { start: 0.35, speed: 0.01 })
  const steps = [['Picked up', 0], ['In transit', 0.05], ['Arrived', 1]]
  return (
    <section id="tracking" className="section bg-navy text-white">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm font-semibold text-sun"><span className="h-2 w-2 animate-pulse rounded-full bg-sun" /> Live</span>
          <h2 className="h2 mt-4">See your cargo. Every kilometre.</h2>
          <p className="mt-4 max-w-md text-lg text-white/65">Real-time GPS from the driver's phone, straight to your screen.</p>
          <div className="mt-8 space-y-4">
            {steps.map(([l, at]) => (
              <div key={l} className="flex items-center gap-4">
                <span className={`grid h-9 w-9 place-items-center rounded-full ${progress >= at ? 'bg-sun text-navy' : 'bg-white/10 text-white/40'}`}><CircleCheck size={18} /></span>
                <span className={progress >= at ? 'font-semibold' : 'text-white/50'}>{l}</span>
              </div>
            ))}
          </div>
          <Link to="/customer/track" className="btn-sun mt-10">Open live tracking <ArrowRight size={18} /></Link>
        </div>
        <div className="relative h-[380px] overflow-hidden rounded-[28px] border border-white/10 sm:h-[460px]">
          <TrackingMap route={route} position={position} travelled={travelled} fromLabel="Kigali" toLabel="Musanze" />
          <div className="absolute bottom-4 left-4 right-4 z-[500] flex items-center gap-4 rounded-2xl bg-white p-4 text-ink shadow-lift sm:right-auto sm:w-80">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand text-white"><Truck size={24} /></span>
            <div className="flex-1">
              <p className="text-sm font-bold">RAC 903 A · Claude M.</p>
              <div className="mt-2 h-2 rounded-full bg-canvas"><div className="h-2 rounded-full bg-brand transition-all" style={{ width: `${Math.round(progress * 100)}%` }} /></div>
            </div>
            <span className="text-sm font-extrabold">{Math.round(progress * 100)}%</span>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- Fleet ---------- */
function Fleet() {
  const v = [
    { t: 'Pickups & vans', c: 'Up to 1.5 t', d: 'Home moves · small deliveries', s: 0.75 },
    { t: 'Medium trucks', c: '3 – 10 t', d: 'Produce · retail stock', s: 0.9 },
    { t: 'Heavy trucks', c: '10 – 30 t', d: 'Construction · long haul', s: 1.05 },
    { t: 'Moving crews', c: 'Packed & moved', d: 'Homes · offices · shops', s: 0.85 },
  ]
  return (
    <section className="section bg-canvas">
      <div className="container-x">
        <div className="max-w-2xl"><span className="eyebrow">Any size</span><h2 className="h2 mt-4">From one sofa to 30 tonnes.</h2></div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {v.map((x) => (
            <div key={x.t} className="card overflow-hidden">
              <div className="grid h-40 place-items-center bg-gradient-to-b from-brand-50 to-white">
                <svg width={150 * x.s} height={80 * x.s} viewBox="0 0 150 80" aria-hidden="true">
                  <ellipse cx="75" cy="74" rx="66" ry="5" fill="#0B2350" opacity=".08" />
                  <rect x="6" y="14" width="92" height="46" rx="6" fill="#1557E0" />
                  <rect x="14" y="24" width="76" height="6" rx="3" fill="#fff" opacity=".35" />
                  <path d="M98 28h24l18 18v14H98z" fill="#0B2350" />
                  <path d="M104 33h16l11 11h-27z" fill="#BFD6FF" />
                  <circle cx="34" cy="64" r="10" fill="#0C1B3A" /><circle cx="34" cy="64" r="4" fill="#F9C22E" />
                  <circle cx="118" cy="64" r="10" fill="#0C1B3A" /><circle cx="118" cy="64" r="4" fill="#F9C22E" />
                </svg>
              </div>
              <div className="p-6">
                <span className="chip bg-sun-100 text-[#8a5a00]">{x.c}</span>
                <h3 className="mt-3 text-lg font-bold">{x.t}</h3>
                <p className="mt-1 text-sm text-ink-500">{x.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- CTA + Footer ---------- */
function CTA() {
  return (
    <section className="bg-white px-5 py-20 sm:px-8">
      <div className="container-x relative overflow-hidden rounded-[32px] bg-gradient-to-br from-brand to-navy px-8 py-14 text-white sm:px-14">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sun/20 blur-3xl" />
        <div className="relative flex flex-wrap items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="text-3xl font-extrabold leading-tight sm:text-5xl">Ready to move?</h2>
            <p className="mt-3 text-lg text-white/75">Join MOVANTA — free for shippers and vehicle owners.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/register" className="btn-sun h-12 px-6">Ship cargo</Link>
            <Link to="/register?role=owner" className="btn-outline-light h-12 px-6">Register a vehicle</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  const cols = [['Product', ['Ship cargo', 'Drive & earn', 'Live tracking', 'AI assistant']], ['Company', ['About', 'Careers', 'Contact']], ['Support', ['Help centre', 'Safety', 'Terms', 'Privacy']]]
  return (
    <footer className="bg-navy-900 px-5 pb-10 pt-16 text-white/70 sm:px-8">
      <div className="container-x grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo light tagline />
          <p className="mt-5 max-w-xs text-sm">Connecting cargo to capacity across Rwanda and East Africa.</p>
          <p className="mt-4 flex items-center gap-2 text-sm"><MapPin size={16} className="text-sun" /> Kigali, Rwanda</p>
        </div>
        {cols.map(([h, items]) => (
          <div key={h}><p className="font-semibold text-white">{h}</p><ul className="mt-4 space-y-3 text-sm">{items.map((i) => <li key={i}><a href="#" className="hover:text-white">{i}</a></li>)}</ul></div>
        ))}
      </div>
      <div className="container-x mt-12 flex flex-wrap justify-between gap-4 border-t border-white/10 pt-6 text-sm">
        <span>© {new Date().getFullYear()} MOVANTA. All rights reserved.</span>
        <span className="flex items-center gap-1"><Star size={14} className="text-sun" /> Made in Kigali</span>
      </div>
    </footer>
  )
}

export default function Landing() {
  return (
    <>
      <Navbar />
      <Hero />
      <BuiltFor />
      <HowItWorks />
      <TwoSides />
      <Features />
      <TrackingShowcase />
      <Fleet />
      <CTA />
      <Footer />
    </>
  )
}
