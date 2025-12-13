"use client"

import { useRef, useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const similarAnime = [
  { title: "Любовь это война", poster: "/kaguya-sama-love-is-war-anime.jpg" },
  { title: "Госпожа Кагуя", poster: "/romance-comedy-office-anime.jpg" },
  { title: "Рабочий будни", poster: "/workplace-romance-anime.jpg" },
  { title: "Ваби Саби", poster: "/slice-of-life-anime-romantic.jpg" },
  { title: "Сладкая жизнь", poster: "/cute-romantic-anime-couple.jpg" },
  { title: "Офисные войны", poster: "/office-comedy-anime.jpg" },
  { title: "Тихий голос", poster: "/kaguya-sama-love-is-war-anime.jpg" },
  { title: "Твоё имя", poster: "/romance-comedy-office-anime.jpg" },
]

export function SimilarAnime() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current
      setCanScrollLeft(scrollLeft > 0)
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10)
    }
  }

  useEffect(() => {
    checkScroll()
    window.addEventListener("resize", checkScroll)
    return () => window.removeEventListener("resize", checkScroll)
  }, [])

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -300 : 300
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" })
    }
  }

  return (
    <div className="mt-12">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Похожие аниме</h2>
        <div className="flex gap-2">
          <button
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
            className={`flex h-8 w-8 items-center justify-center rounded-lg border border-border transition-colors ${
              canScrollLeft ? "hover:bg-secondary" : "opacity-30 cursor-not-allowed"
            }`}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
            className={`flex h-8 w-8 items-center justify-center rounded-lg border border-border transition-colors ${
              canScrollRight ? "hover:bg-secondary" : "opacity-30 cursor-not-allowed"
            }`}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        onScroll={checkScroll}
        className="flex gap-3 sm:gap-4 overflow-x-auto pb-2 scrollbar-hide"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {similarAnime.map((anime, i) => (
          <div key={i} className="group cursor-pointer flex-shrink-0 w-[100px] sm:w-[130px] md:w-[150px]">
            <div className="overflow-hidden rounded-xl aspect-[2/3]">
              <img
                src={anime.poster || "/placeholder.svg"}
                alt={anime.title}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <p className="mt-2 text-xs sm:text-sm font-medium truncate">{anime.title}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
