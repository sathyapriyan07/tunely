import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Card from './Card'

export default function RowSection({ title, items = [], type }) {
  const ref = useRef(null)

  const scroll = (dir) => {
    ref.current?.scrollBy({ left: dir * 200, behavior: 'smooth' })
  }

  if (!items.length) return null

  return (
    <section className="mb-10">
      <div className="flex items-center justify-between mb-4 px-6 md:px-10">
        <h2 className="text-[17px] font-bold text-[#f2f2f7] tracking-tight">{title}</h2>
        <div className="flex gap-1.5">
          <button
            onClick={() => scroll(-1)}
            className="w-7 h-7 rounded-full bg-white/8 hover:bg-white/14 text-[#8e8e93] hover:text-[#f2f2f7] transition-all duration-200 flex items-center justify-center"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={() => scroll(1)}
            className="w-7 h-7 rounded-full bg-white/8 hover:bg-white/14 text-[#8e8e93] hover:text-[#f2f2f7] transition-all duration-200 flex items-center justify-center"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
      <div
        ref={ref}
        className="flex gap-4 overflow-x-auto scroll-hide px-6 md:px-10 pb-1 snap-x"
      >
        {items.map(item => (
          <div key={item.id} className="snap-start">
            <Card item={item} type={type} />
          </div>
        ))}
      </div>
    </section>
  )
}
