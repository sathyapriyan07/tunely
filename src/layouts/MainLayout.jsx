import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-[#0f0f0f] text-[#f5f5f5]">
      <Navbar />
      <main className="max-w-screen-xl mx-auto pb-16">
        <Outlet />
      </main>
    </div>
  )
}
