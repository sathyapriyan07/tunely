import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Card from './Card'

export default function RowSection({ title, items = [], type }) {
  const ref = useRef(null)

  const scroll = (dir) => {
    ref.current?.scrollBy({ left: dir * 220, behavior: 'smooth' })
  }

  if (!items.length) return null

  return (
    <section className="mb-10">
      <div className="flex items-center justify-between mb-4 px-4 md:px-8">
        <h2 className="text-xl font-bold text-[#f5f5f5]">{title}</h2>
        <div className="flex gap-2">
          <button onClick={() => scroll(-1)} className="p-1.5 rounded-full bg-[#1a1a1a] hover:bg-[#2a2a2a] text-[#a0a0a0] hover:text-white transition-colors">
            <ChevronLeft size={18} />
          </button>
          <button onClick={() => scroll(1)} className="p-1.5 rounded-full bg-[#1a1a1a] hover:bg-[#2a2a2a] text-[#a0a0a0] hover:text-white transition-colors">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
      <div ref={ref} className="flex gap-4 overflow-x-auto scroll-hide px-4 md:px-8 pb-2">
        {items.map(item => (
          <Card key={item.id} item={item} type={type} />
        ))}
      </div>
    </section>
  )
}
