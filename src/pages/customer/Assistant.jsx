import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Send, Sparkles, Mic, Star } from 'lucide-react'
import { LogoMark } from '../../components/Logo'
import { towns, findMatches, rwf } from '../../data/mock'

const suggestions = ['Move 2 tons from Kigali to Huye', 'Cheapest truck Musanze to Kigali', 'Pickup for a sofa in Kigali to Rwamagana']

// Simple rule-based demo. Swap for a real LLM endpoint later (README step 11).
function reply(text) {
  const names = Object.keys(towns)
  const found = names.filter((n) => text.toLowerCase().includes(n.toLowerCase()))
  const t = text.toLowerCase().match(/(\d+(?:\.\d+)?)\s*(t|ton|tons|tonnes|kg)/)
  const kg = t ? (t[2] === 'kg' ? +t[1] : +t[1] * 1000) : /sofa|pickup|furniture/i.test(text) ? 300 : 1000
  if (found.length >= 2) {
    const [from, to] = text.toLowerCase().indexOf(found[0].toLowerCase()) < text.toLowerCase().indexOf(found[1].toLowerCase()) ? found : [found[1], found[0]]
    const m = findMatches({ from, to, kg, type: kg <= 1500 ? 'any' : 'any' }).slice(0, 2)
    if (!m.length) return { text: `I couldn't find a vehicle for ${kg.toLocaleString()} kg right now. Want me to split the load?` }
    return { text: `Here are the best options for ${kg.toLocaleString()} kg from ${from} to ${to}:`, matches: m, from, to, kg }
  }
  return { text: 'Tell me where from, where to and roughly how heavy — e.g. "3 tons from Rubavu to Kigali".' }
}

export default function Assistant() {
  const [msgs, setMsgs] = useState([{ me: false, text: 'Muraho! I\'m your MOVANTA assistant. What do you need to move today?' }])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const end = useRef(null)
  useEffect(() => end.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }), [msgs, typing])

  const send = (text) => {
    if (!text.trim()) return
    setMsgs((m) => [...m, { me: true, text }])
    setInput(''); setTyping(true)
    setTimeout(() => { setMsgs((m) => [...m, { me: false, ...reply(text) }]); setTyping(false) }, 700)
  }

  return (
    <div className="card flex h-[calc(100vh-12rem)] min-h-[520px] flex-col overflow-hidden lg:h-[calc(100vh-8rem)]">
      <div className="flex items-center gap-3 border-b border-line px-5 py-4">
        <LogoMark size={40} />
        <div><p className="font-bold">MOVANTA AI</p><p className="flex items-center gap-1.5 text-xs text-emerald-600"><span className="h-2 w-2 rounded-full bg-emerald-500" /> Online · English, Kinyarwanda, French</p></div>
      </div>
      <div className="flex-1 space-y-4 overflow-y-auto bg-canvas/60 p-5">
        {msgs.map((m, i) => (
          <div key={i} className={`flex ${m.me ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] sm:max-w-[70%] ${m.me ? 'rounded-2xl rounded-br-md bg-brand px-4 py-3 text-white' : ''}`}>
              {!m.me && <p className="rounded-2xl rounded-bl-md bg-white px-4 py-3 shadow-card">{m.text}</p>}
              {m.me && m.text}
              {m.matches && (
                <div className="mt-3 space-y-2">
                  {m.matches.map((x) => (
                    <div key={x.id} className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-card">
                      <div className="min-w-0 flex-1"><p className="truncate font-bold">{x.name}</p><p className="flex items-center gap-1 text-xs text-ink-500"><Star size={12} className="fill-sun text-sun" /> {x.rating} · {x.vehicle}{(x.enRoute || x.returnTrip) && ' · −25%'}</p></div>
                      <div className="text-right"><p className="font-extrabold whitespace-nowrap">{rwf(x.price)}</p>
                        <Link to={`/customer/request?from=${m.from}&to=${m.to}&kg=${m.kg}`} className="text-xs font-semibold text-brand">Book →</Link></div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        {typing && <div className="flex gap-1 rounded-2xl bg-white px-4 py-4 shadow-card w-16">{[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 animate-bounce rounded-full bg-ink-300" style={{ animationDelay: `${i * 0.15}s` }} />)}</div>}
        <div ref={end} />
      </div>
      <div className="border-t border-line p-4">
        <div className="mb-3 flex gap-2 overflow-x-auto pb-1">
          {suggestions.map((s) => <button key={s} onClick={() => send(s)} className="chip shrink-0 bg-brand-50 py-2 text-brand hover:bg-brand-100"><Sparkles size={12} /> {s}</button>)}
        </div>
        <form onSubmit={(e) => { e.preventDefault(); send(input) }} className="flex gap-2">
          <button type="button" className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-canvas text-ink-500" aria-label="Voice input"><Mic size={20} /></button>
          <input value={input} onChange={(e) => setInput(e.target.value)} className="input" placeholder="Type your message…" />
          <button className="btn-primary h-12 w-12 shrink-0 px-0" aria-label="Send"><Send size={18} /></button>
        </form>
      </div>
    </div>
  )
}
