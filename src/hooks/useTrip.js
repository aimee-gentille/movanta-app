import { useEffect, useMemo, useState } from 'react'

// Moves a vehicle along a route (array of [lat, lng]).
// In production, replace this with live GPS positions from the driver's phone
// (e.g. via WebSocket / Firebase) and pass them to <TrackingMap position={...} />.
export function pointAt(route, t) {
  const segs = []
  let total = 0
  for (let i = 1; i < route.length; i++) {
    const [a, b] = [route[i - 1], route[i]]
    const len = Math.hypot(b[0] - a[0], b[1] - a[1])
    segs.push({ a, b, len, start: total })
    total += len
  }
  const target = Math.min(Math.max(t, 0), 1) * total
  const s = segs.find((x) => target <= x.start + x.len) || segs[segs.length - 1]
  const k = s.len ? (target - s.start) / s.len : 0
  const pos = [s.a[0] + (s.b[0] - s.a[0]) * k, s.a[1] + (s.b[1] - s.a[1]) * k]
  const idx = segs.indexOf(s)
  const done = [...route.slice(0, idx + 1), pos]
  return { pos, done }
}

export default function useTrip(route, { start = 0, speed = 0.004, running = true } = {}) {
  const [progress, setProgress] = useState(start)
  useEffect(() => setProgress(start), [route, start])
  useEffect(() => {
    if (!running) return
    const id = setInterval(() => setProgress((p) => (p >= 1 ? 1 : Math.min(1, p + speed))), 1000)
    return () => clearInterval(id)
  }, [running, speed])
  const { pos, done } = useMemo(() => pointAt(route, progress), [route, progress])
  return { progress, position: pos, travelled: done, setProgress }
}
