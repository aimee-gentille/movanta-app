import { useEffect } from 'react'
import { MapContainer, TileLayer, Polyline, Marker, Tooltip, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const pin = (color, label) =>
  L.divIcon({
    className: 'mv-pin',
    iconSize: [34, 42],
    iconAnchor: [17, 40],
    html: `<svg width="34" height="42" viewBox="0 0 34 42"><path d="M17 41s14-13.2 14-24A14 14 0 0 0 3 17c0 10.8 14 24 14 24z" fill="${color}" stroke="#fff" stroke-width="2.5"/><text x="17" y="21.5" text-anchor="middle" font-size="12" font-weight="800" fill="#fff" font-family="Plus Jakarta Sans,sans-serif">${label}</text></svg>`,
  })

const truckIcon = L.divIcon({
  className: 'mv-pin',
  iconSize: [52, 52],
  iconAnchor: [26, 26],
  html: `<div style="position:relative;width:52px;height:52px;display:grid;place-items:center">
    <span style="position:absolute;inset:6px;border-radius:50%;background:rgba(21,87,224,.35);animation:ping2 1.8s ease-out infinite"></span>
    <span style="position:relative;width:40px;height:40px;border-radius:50%;background:#1557E0;border:3px solid #fff;box-shadow:0 6px 16px rgba(11,35,80,.35);display:grid;place-items:center">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>
    </span></div>`,
})

function FitRoute({ route, pad }) {
  const map = useMap()
  useEffect(() => {
    map.fitBounds(L.latLngBounds(route), pad || { padding: [40, 40] })
  }, [map, route, pad])
  return null
}

export default function TrackingMap({ route, position, travelled, fromLabel, toLabel, className = '', zoomControl = true, pad }) {
  return (
    <MapContainer center={route[0]} zoom={9} scrollWheelZoom={false} zoomControl={zoomControl} className={`h-full w-full ${className}`}>
      {/* Free map tiles (CARTO / OpenStreetMap). To use Google Maps instead, see README step 9. */}
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
      />
      <FitRoute route={route} pad={pad} />
      <Polyline positions={route} pathOptions={{ color: '#0B2350', weight: 6, opacity: 0.18 }} />
      <Polyline positions={route} pathOptions={{ color: '#0B2350', weight: 2, opacity: 0.5, dashArray: '6 8' }} />
      {travelled && <Polyline positions={travelled} pathOptions={{ color: '#1557E0', weight: 6, opacity: 0.95 }} />}
      <Marker position={route[0]} icon={pin('#0B2350', 'A')}>
        {fromLabel && <Tooltip direction="top" offset={[0, -36]} permanent>{fromLabel}</Tooltip>}
      </Marker>
      <Marker position={route[route.length - 1]} icon={pin('#14935B', 'B')}>
        {toLabel && <Tooltip direction="top" offset={[0, -36]} permanent>{toLabel}</Tooltip>}
      </Marker>
      {position && <Marker position={position} icon={truckIcon} zIndexOffset={1000} />}
    </MapContainer>
  )
}
