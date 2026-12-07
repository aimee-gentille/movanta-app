import { X } from 'lucide-react'
import { useEffect } from 'react'

export function StatCard({ icon: Icon, label, value, hint, tone = 'brand' }) {
  const tones = {
    brand: 'bg-brand-50 text-brand',
    sun: 'bg-sun-100 text-sun-600',
    green: 'bg-emerald-50 text-emerald-600',
    navy: 'bg-navy/5 text-navy',
  }
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between">
        <span className={`grid h-11 w-11 place-items-center rounded-xl ${tones[tone]}`}><Icon size={22} /></span>
        {hint && <span className="chip bg-emerald-50 text-emerald-700">{hint}</span>}
      </div>
      <p className="mt-4 text-2xl font-extrabold tracking-tight">{value}</p>
      <p className="text-sm text-ink-500">{label}</p>
    </div>
  )
}

const statusStyles = {
  'In transit': 'bg-brand-50 text-brand',
  Scheduled: 'bg-sun-100 text-[#8a5a00]',
  Delivered: 'bg-emerald-50 text-emerald-700',
  Available: 'bg-emerald-50 text-emerald-700',
  'On trip': 'bg-brand-50 text-brand',
  Maintenance: 'bg-rose-50 text-rose-600',
  Accepted: 'bg-emerald-50 text-emerald-700',
}
export function Status({ children }) {
  return (
    <span className={`chip ${statusStyles[children] || 'bg-canvas text-ink-500'}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {children}
    </span>
  )
}

export function PageHeader({ title, subtitle, action }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{title}</h1>
        {subtitle && <p className="mt-1 text-ink-500">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}

export function Modal({ open, onClose, title, children }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    if (open) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])
  if (!open) return null
  return (
    <div className="fixed inset-0 z-[2000] flex items-end sm:items-center justify-center bg-navy-900/60 p-0 sm:p-6" onClick={onClose}>
      <div className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl bg-white shadow-lift max-h-[92vh] overflow-y-auto" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={title}>
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <h3 className="text-lg font-bold">{title}</h3>
          <button onClick={onClose} className="grid h-10 w-10 place-items-center rounded-xl hover:bg-canvas" aria-label="Close"><X size={20} /></button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  )
}

export function Segmented({ options, value, onChange }) {
  return (
    <div className="inline-flex rounded-xl bg-canvas p-1 border border-line">
      {options.map((o) => (
        <button key={o.value} onClick={() => onChange(o.value)} className={`h-10 rounded-lg px-4 text-sm font-semibold transition ${value === o.value ? 'bg-white text-ink shadow-card' : 'text-ink-500 hover:text-ink'}`}>
          {o.label}
        </button>
      ))}
    </div>
  )
}

export function Avatar({ name, className = '' }) {
  const initials = name.split(' ').map((p) => p[0]).slice(0, 2).join('')
  return <span className={`grid place-items-center rounded-full bg-gradient-to-br from-brand to-navy font-bold text-white ${className}`}>{initials}</span>
}
