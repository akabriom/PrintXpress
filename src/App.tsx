import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { LandingPage } from './pages/LandingPage'
import { PlaceholderPage } from './pages/PlaceholderPage'
import { StudentDashboard } from './pages/StudentDashboard'
import { ShopDashboard } from './pages/ShopDashboard'

export default function App() {
  return <Routes>
    <Route element={<AppShell />}>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<PlaceholderPage title="Welcome back" eyebrow="Your account" description="Sign in to manage your campus printing." />} />
      <Route path="/register" element={<PlaceholderPage title="Create your account" eyebrow="Get started" description="A home for your campus print orders." />} />
      <Route path="/student" element={<StudentDashboard />} />
      <Route path="/student/remote-print" element={<PlaceholderPage title="Print from anywhere" eyebrow="Remote printing" description="Prepare a print order before you get to the shop." />} />
      <Route path="/student/walk-in" element={<PlaceholderPage title="Print at the counter" eyebrow="Walk-in printing" description="Start a walk-in order when you arrive at the print shop." />} />
      <Route path="/student/orders" element={<PlaceholderPage title="Your print history" eyebrow="Orders" description="Your recent and past print orders will appear here." />} />
      <Route path="/shop" element={<ShopDashboard />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Route>
  </Routes>
}
