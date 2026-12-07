import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { LayoutDashboard, PackagePlus, Package, Bot, Boxes, Truck, Navigation, Map } from 'lucide-react'
import Landing from './pages/Landing'
import Auth from './pages/Auth'
import DashboardLayout from './layouts/DashboardLayout'
import CustomerHome from './pages/customer/CustomerHome'
import NewRequest from './pages/customer/NewRequest'
import Bookings from './pages/customer/Bookings'
import Track from './pages/customer/Track'
import Assistant from './pages/customer/Assistant'
import OwnerHome from './pages/owner/OwnerHome'
import LoadBoard from './pages/owner/LoadBoard'
import Vehicles from './pages/owner/Vehicles'
import LiveTrip from './pages/owner/LiveTrip'

const customerNav = [
  { to: '/customer', end: true, label: 'Overview', short: 'Home', icon: LayoutDashboard },
  { to: '/customer/request', label: 'Ship cargo', short: 'Ship', icon: PackagePlus },
  { to: '/customer/bookings', label: 'My bookings', short: 'Bookings', icon: Package },
  { to: '/customer/track', label: 'Live tracking', short: 'Track', icon: Map },
  { to: '/customer/assistant', label: 'AI assistant', short: 'AI', icon: Bot },
]
const ownerNav = [
  { to: '/owner', end: true, label: 'Overview', short: 'Home', icon: LayoutDashboard },
  { to: '/owner/loads', label: 'Load board', short: 'Loads', icon: Boxes },
  { to: '/owner/trip', label: 'Live trip', short: 'Trip', icon: Navigation },
  { to: '/owner/vehicles', label: 'My fleet', short: 'Fleet', icon: Truck },
]

function ScrollTop() {
  const { pathname } = useLocation()
    useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollTop />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Auth mode="login" />} />
        <Route path="/register" element={<Auth mode="register" />} />

        <Route path="/customer" element={<DashboardLayout role="customer" nav={customerNav} user={{ name: 'Jean Paul Uwimana', sub: 'Shipper · Kigali' }} />}>
          <Route index element={<CustomerHome />} />
          <Route path="request" element={<NewRequest />} />
          <Route path="bookings" element={<Bookings />} />
          <Route path="track" element={<Track />} />
          <Route path="track/:id" element={<Track />} />
          <Route path="assistant" element={<Assistant />} />
        </Route>

        <Route path="/owner" element={<DashboardLayout role="owner" nav={ownerNav} user={{ name: 'Claude Mugisha', sub: 'Northern Line Transport' }} />}>
          <Route index element={<OwnerHome />} />
          <Route path="loads" element={<LoadBoard />} />
          <Route path="trip" element={<LiveTrip />} />
          <Route path="vehicles" element={<Vehicles />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
