import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f2f2f7]">
      <Navbar />
      <main className="max-w-screen-xl mx-auto pb-24 md:pb-12">
        <Outlet />
      </main>
    </div>
  )
}
