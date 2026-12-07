import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Eye, EyeOff, PackagePlus, Truck, ArrowRight, ShieldCheck, Sparkles, Navigation } from 'lucide-react'
import Logo from '../components/Logo'

export default function Auth({ mode }) {
  const [params] = useSearchParams()
  const [role, setRole] = useState(params.get('role') === 'owner' ? 'owner' : 'customer')
  const [show, setShow] = useState(false)
  const navigate = useNavigate()
  const isLogin = mode === 'login'
  // Frontend only: replace with a real API call (see README step 12)
  const submit = (e) => { e.preventDefault(); navigate(role === 'owner' ? '/owner' : '/customer') }

  const roles = [
    { v: 'customer', icon: PackagePlus, t: 'Ship cargo', d: 'I need transport' },
    { v: 'owner', icon: Truck, t: 'Drive & earn', d: 'I own vehicles' },
  ]

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col px-5 py-8 sm:px-12">
        <Link to="/"><Logo /></Link>
        <div className="mx-auto my-auto w-full max-w-md py-10">
          <h1 className="text-3xl font-extrabold tracking-tight">{isLogin ? 'Welcome back' : 'Create your account'}</h1>
          <p className="mt-2 text-ink-500">{isLogin ? 'Log in to continue.' : 'Free to join. Ready in a minute.'}</p>

          <div className="mt-8 grid grid-cols-2 gap-3">
            {roles.map((r) => (
              <button key={r.v} type="button" onClick={() => setRole(r.v)} className={`rounded-2xl border-2 p-4 text-left transition ${role === r.v ? 'border-brand bg-brand-50' : 'border-line hover:border-brand/40'}`}>
                <r.icon size={24} className={role === r.v ? 'text-brand' : 'text-ink-300'} />
                <p className="mt-3 font-bold">{r.t}</p>
                <p className="text-xs text-ink-500">{r.d}</p>
              </button>
            ))}
          </div>

          <form onSubmit={submit} className="mt-6 space-y-4">
            {!isLogin && (
              <div><label className="label" htmlFor="name">{role === 'owner' ? 'Full name or company' : 'Full name'}</label><input id="name" className="input" placeholder="Jean Paul Uwimana" /></div>
            )}
            <div><label className="label" htmlFor="phone">Phone or email</label><input id="phone" className="input" placeholder="+250 7XX XXX XXX" /></div>
            <div>
              <div className="flex justify-between"><label className="label" htmlFor="pw">Password</label>{isLogin && <a href="#" className="text-sm font-semibold text-brand">Forgot?</a>}</div>
              <div className="relative">
                <input id="pw" type={show ? 'text' : 'password'} className="input pr-12" placeholder="••••••••" />
                <button type="button" onClick={() => setShow(!show)} className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-lg text-ink-300 hover:text-ink" aria-label="Show password">{show ? <EyeOff size={18} /> : <Eye size={18} />}</button>
              </div>
            </div>
            <button className="btn-primary h-12 w-full">{isLogin ? 'Log in' : 'Create account'} <ArrowRight size={18} /></button>
          </form>

          <div className="my-6 flex items-center gap-3 text-xs text-ink-300"><span className="h-px flex-1 bg-line" /> or <span className="h-px flex-1 bg-line" /></div>
          <button onClick={submit} className="btn-ghost h-12 w-full">
            <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>
            Continue with Google
          </button>

          <p className="mt-8 text-center text-sm text-ink-500">
            {isLogin ? <>New to MOVANTA? <Link to={`/register?role=${role}`} className="font-semibold text-brand">Create an account</Link></> : <>Already have an account? <Link to="/login" className="font-semibold text-brand">Log in</Link></>}
          </p>
        </div>
      </div>

      <div className="relative hidden overflow-hidden bg-navy p-12 text-white lg:flex lg:flex-col lg:justify-end">
        <div className="absolute -right-32 -top-32 h-[480px] w-[480px] rounded-full bg-brand/50 blur-[110px]" />
        <svg className="absolute inset-0 h-full w-full opacity-60" viewBox="0 0 600 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <path d="M-20 700 C120 640 160 520 260 500 S420 380 460 280 S540 120 640 80" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="22" strokeLinecap="round" />
          <path d="M-20 700 C120 640 160 520 260 500 S420 380 460 280 S540 120 640 80" fill="none" stroke="#F9C22E" strokeWidth="4" strokeDasharray="2 14" strokeLinecap="round" />
          <circle cx="260" cy="500" r="12" fill="#1557E0" stroke="#fff" strokeWidth="4" />
        </svg>
        <div className="relative">
          <h2 className="max-w-md text-4xl font-extrabold leading-tight">{role === 'owner' ? 'Full trucks. Both ways.' : 'Your cargo, in good hands.'}</h2>
          <div className="mt-8 space-y-4">
            {[[Sparkles, 'AI matches in seconds'], [ShieldCheck, 'Verified users only'], [Navigation, 'Live GPS on every trip']].map(([I, t]) => (
              <p key={t} className="flex items-center gap-3 text-white/85"><span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10"><I size={20} className="text-sun" /></span> {t}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
