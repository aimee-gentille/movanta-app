import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom'
import { Bell, Search, LogOut, ArrowLeftRight } from 'lucide-react'
import Logo, { LogoMark } from '../components/Logo'
import { Avatar } from '../components/ui'

export default function DashboardLayout({ role, nav, user }) {
  const navigate = useNavigate()
  const other = role === 'customer' ? { to: '/owner', label: 'Vehicle owner view' } : { to: '/customer', label: 'Customer view' }
  return (
    <div className="min-h-screen bg-canvas lg:pl-72">
      {/* Sidebar – desktop */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 flex-col bg-navy px-5 py-6 text-white lg:flex">
        <Link to="/" className="px-2"><Logo light /></Link>
        <p className="mt-8 px-3 text-xs font-semibold uppercase tracking-wider text-white/40">{role === 'customer' ? 'Shipper' : 'Vehicle owner'}</p>
        <nav className="mt-3 flex flex-col gap-1">
          {nav.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-3 text-[15px] font-medium transition ${isActive ? 'bg-brand text-white shadow-[0_8px_20px_rgba(21,87,224,.35)]' : 'text-white/70 hover:bg-white/5 hover:text-white'}`}>
              <Icon size={20} /> {label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto space-y-3">
          <div className="rounded-2xl bg-white/5 p-4 border border-white/10">
            <p className="text-sm font-semibold">Need help?</p>
            <p className="mt-1 text-xs text-white/60">Support 7 days a week · +250 788 000 000</p>
          </div>
          <Link to={other.to} className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-white/70 hover:bg-white/5 hover:text-white"><ArrowLeftRight size={18} /> {other.label}</Link>
          <button onClick={() => navigate('/login')} className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-white/70 hover:bg-white/5 hover:text-white"><LogOut size={18} /> Log out</button>
        </div>
      </aside>

      {/* Top bar */}
      <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-line bg-white/85 px-4 backdrop-blur sm:px-8">
        <Link to="/" className="lg:hidden"><LogoMark size={36} /></Link>
        <div className="relative hidden flex-1 max-w-md sm:block">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-300" />
          <input className="input h-11 pl-10 bg-canvas border-transparent" placeholder={role === 'customer' ? 'Search bookings, places…' : 'Search loads, vehicles…'} />
        </div>
        <div className="ml-auto flex items-center gap-2">
          <Link to={other.to} className="lg:hidden btn-ghost h-10 px-3 text-sm"><ArrowLeftRight size={16} /><span className="hidden sm:inline">Switch</span></Link>
          <button className="relative grid h-10 w-10 place-items-center rounded-xl hover:bg-canvas" aria-label="Notifications">
            <Bell size={20} /><span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-rose-500 ring-2 ring-white" />
          </button>
          <div className="flex items-center gap-3 pl-2">
            <Avatar name={user.name} className="h-10 w-10 text-sm" />
            <div className="hidden leading-tight sm:block">
              <p className="text-sm font-bold">{user.name}</p>
              <p className="text-xs text-ink-500">{user.sub}</p>
            </div>
          </div>
        </div>
      </header>

      <main className="px-4 pb-28 pt-6 sm:px-8 lg:pb-12">
        <div className="mx-auto max-w-7xl"><Outlet /></div>
      </main>

      {/* Bottom tabs – mobile */}
      <nav className="fixed inset-x-0 bottom-0 z-30 grid border-t border-line bg-white/95 backdrop-blur lg:hidden" style={{ gridTemplateColumns: `repeat(${nav.length}, minmax(0,1fr))`, paddingBottom: 'env(safe-area-inset-bottom)' }}>
        {nav.map(({ to, short, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end} className={({ isActive }) => `flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold ${isActive ? 'text-brand' : 'text-ink-300'}`}>
            <Icon size={22} /> {short || label}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
