// Sample data for the frontend. Replace with API calls when the backend is ready.

export const towns = {
  Kigali: [-1.9441, 30.0619],
  Musanze: [-1.4998, 29.635],
  Huye: [-2.5967, 29.7394],
  Rubavu: [-1.6794, 29.26],
  Rusizi: [-2.4846, 28.9075],
  Nyagatare: [-1.293, 30.326],
  Rwamagana: [-1.9487, 30.4347],
  Muhanga: [-2.0845, 29.7562],
}

// Approximate road waypoints (for drawing routes on the map)
export const routes = {
  'Kigali-Musanze': [[-1.9441, 30.0619], [-1.9365, 30.0446], [-1.9002, 30.0128], [-1.8536, 29.9887], [-1.7705, 29.9466], [-1.7125, 29.8858], [-1.6633, 29.7952], [-1.6011, 29.7322], [-1.5459, 29.6745], [-1.4998, 29.635]],
  'Kigali-Huye': [[-1.9441, 30.0619], [-1.9706, 30.0103], [-2.0265, 29.9248], [-2.0845, 29.7562], [-2.2181, 29.7442], [-2.3533, 29.7486], [-2.4846, 29.7417], [-2.5967, 29.7394]],
  'Kigali-Rubavu': [[-1.9441, 30.0619], [-1.9365, 30.0446], [-1.9002, 30.0128], [-1.8536, 29.9887], [-1.7705, 29.9466], [-1.7125, 29.8858], [-1.6633, 29.7952], [-1.6011, 29.7322], [-1.5459, 29.6745], [-1.4998, 29.635], [-1.5502, 29.5182], [-1.6236, 29.3962], [-1.6794, 29.26]],
}

export function routeFor(from, to) {
  return routes[`${from}-${to}`] || (routes[`${to}-${from}`] ? [...routes[`${to}-${from}`]].reverse() : [towns[from], towns[to]])
}

export function distanceKm(a, b) {
  const r = Math.PI / 180
  const [x1, y1] = towns[a], [x2, y2] = towns[b]
  const d = Math.acos(Math.sin(x1 * r) * Math.sin(x2 * r) + Math.cos(x1 * r) * Math.cos(x2 * r) * Math.cos((y2 - y1) * r)) * 6371
  return Math.round(d * 1.45) // road factor
}

export const rwf = (n) => 'RWF ' + (Math.round(n / 500) * 500).toLocaleString('en-US')

export const transporters = [
  { id: 't1', name: 'Ishimwe Haulage', type: 'truck', cap: 10000, at: 'Musanze', to: 'Kigali', rate: 520, rating: 4.9, reviews: 212, vehicle: '10 t closed truck', plate: 'RAD 482 C', driver: 'Eric N.' },
  { id: 't2', name: 'Kigali Cargo Movers', type: 'truck', cap: 8000, at: 'Kigali', to: 'Kigali', rate: 600, rating: 4.7, reviews: 189, vehicle: '8 t truck', plate: 'RAE 115 B', driver: 'Jean B.' },
  { id: 't3', name: 'Northern Line Transport', type: 'truck', cap: 7000, at: 'Kigali', to: 'Musanze', rate: 560, rating: 4.8, reviews: 96, vehicle: '7 t truck', plate: 'RAC 903 A', driver: 'Claude M.' },
  { id: 't4', name: 'Volcano Freight', type: 'heavy', cap: 25000, at: 'Kigali', to: 'Rubavu', rate: 900, rating: 4.6, reviews: 140, vehicle: '25 t trailer', plate: 'RAF 220 D', driver: 'Patrick U.' },
  { id: 't5', name: 'Huye Express', type: 'truck', cap: 3500, at: 'Huye', to: 'Kigali', rate: 450, rating: 4.8, reviews: 180, vehicle: '3.5 t box truck', plate: 'RAB 671 F', driver: 'Alice K.' },
  { id: 't6', name: 'FastMove Pickups', type: 'pickup', cap: 1200, at: 'Kigali', to: 'Kigali', rate: 300, rating: 4.6, reviews: 120, vehicle: '1.2 t pickup', plate: 'RAD 310 G', driver: 'Moses H.' },
  { id: 't7', name: 'Lake Kivu Vans', type: 'pickup', cap: 1500, at: 'Rubavu', to: 'Kigali', rate: 320, rating: 4.4, reviews: 58, vehicle: '1.5 t van', plate: 'RAE 778 H', driver: 'Diane I.' },
]

// AI-style ranking: route fit, return-trip savings, rating, capacity use
export function findMatches({ from, to, kg, type = 'any' }) {
  const d = distanceKm(from, to)
  return transporters
    .filter((v) => v.cap >= kg && (type === 'any' || v.type === type))
    .map((v) => {
      const toPickup = v.at === from ? 0 : distanceKm(v.at, from)
      const enRoute = v.at === from && v.to === to
      const returnTrip = v.at === to && v.to === from
      let price = 15000 + d * v.rate * (0.6 + 0.4 * Math.min(1, kg / v.cap)) + toPickup * v.rate * 0.5
      const saving = enRoute || returnTrip ? 0.25 : 0
      price *= 1 - saving
      const score = (enRoute ? 40 : 0) + (returnTrip ? 25 : 0) - toPickup * 0.25 + v.rating * 8 + (kg / v.cap) * 20
      const hours = (toPickup + d) / 38 + 0.5
      return { ...v, price, score, hours, enRoute, returnTrip, toPickup, distance: d, saving }
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
}

export const customerBookings = [
  { id: 'MV-24081', from: 'Kigali', to: 'Musanze', cargo: '100 bags of maize', kg: 5000, status: 'In transit', progress: 0.46, transporter: 'Northern Line Transport', driver: 'Claude M.', plate: 'RAC 903 A', price: 98000, eta: '1h 10m', date: 'Today, 08:30' },
  { id: 'MV-23977', from: 'Kigali', to: 'Huye', cargo: 'Office furniture', kg: 1100, status: 'Scheduled', progress: 0, transporter: 'FastMove Pickups', driver: 'Moses H.', plate: 'RAD 310 G', price: 61000, eta: 'Tomorrow, 09:00', date: 'Tomorrow' },
  { id: 'MV-23810', from: 'Rubavu', to: 'Kigali', cargo: 'Beverage crates', kg: 3000, status: 'Delivered', progress: 1, transporter: 'Lake Kivu Vans', driver: 'Diane I.', plate: 'RAE 778 H', price: 84500, eta: 'Delivered', date: '2 Dec' },
  { id: 'MV-23702', from: 'Huye', to: 'Kigali', cargo: 'Coffee sacks', kg: 2800, status: 'Delivered', progress: 1, transporter: 'Huye Express', driver: 'Alice K.', plate: 'RAB 671 F', price: 72000, eta: 'Delivered', date: '28 Nov' },
]

export const ownerVehicles = [
  { id: 'v1', name: 'Isuzu FVR', plate: 'RAC 903 A', type: 'Medium truck', cap: 7000, status: 'On trip', location: 'Near Base, Rulindo', driver: 'Claude M.', util: 82 },
  { id: 'v2', name: 'Mitsubishi Fuso', plate: 'RAD 118 E', type: 'Medium truck', cap: 5000, status: 'Available', location: 'Kigali, Nyabugogo', driver: 'Olivier T.', util: 64 },
  { id: 'v3', name: 'Toyota Hilux', plate: 'RAE 552 B', type: 'Pickup', cap: 1000, status: 'Maintenance', location: 'Kigali, Gikondo', driver: '—', util: 41 },
]

export const loadBoard = [
  { id: 'R-5521', from: 'Musanze', to: 'Kigali', cargo: 'Irish potatoes', kg: 6000, budget: 105000, when: 'Today, 15:00', customer: 'Musanze Agro Coop', returnMatch: true, km: 95 },
  { id: 'R-5518', from: 'Kigali', to: 'Rwamagana', cargo: 'Cement bags', kg: 4500, budget: 52000, when: 'Tomorrow, 07:00', customer: 'BuildRight Ltd', returnMatch: false, km: 55 },
  { id: 'R-5514', from: 'Kigali', to: 'Huye', cargo: 'Household move', kg: 1800, budget: 88000, when: 'Fri, 08:00', customer: 'Grace U.', returnMatch: false, km: 135 },
  { id: 'R-5509', from: 'Kigali', to: 'Musanze', cargo: 'Retail stock', kg: 2500, budget: 64000, when: 'Today, 16:30', customer: 'Kinigi Shop', returnMatch: false, km: 95 },
]

export const weeklyEarnings = [
  { d: 'Mon', v: 180 }, { d: 'Tue', v: 240 }, { d: 'Wed', v: 160 }, { d: 'Thu', v: 310 }, { d: 'Fri', v: 280 }, { d: 'Sat', v: 350 }, { d: 'Sun', v: 120 },
]
