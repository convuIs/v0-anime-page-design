"use client"

import type React from "react"

import { useState, useRef } from "react"
import { CountdownTimer } from "./countdown-timer"
import { ActionButtons } from "./action-buttons"
import { ContentTabs } from "./content-tabs"
import { SimilarAnime } from "./similar-anime"
import { PlayerModal } from "./player-modal"
import { DetailsModal } from "./details-modal"
import { Play, Star } from "lucide-react"
import { Button } from "@/components/ui/button"

export function AnimePage() {
  const [isFavorite, setIsFavorite] = useState(false)
  const [showPlayerModal, setShowPlayerModal] = useState(false)
  const [showDetailsModal, setShowDetailsModal] = useState(false)
  const posterRef = useRef<HTMLDivElement>(null)

  const anime = {
    title: "Неумелый сэмпай",
    originalTitle: "Bukiyou na Senpai",
    poster: "/anime-romantic-comedy-office-workers.jpg",
    background: "/anime-romantic-comedy-office-workers.jpg",
    rating: 8.2,
    genres: ["Комедия", "Романтика", "Сейнен"],
    year: 2025,
    episodes: 12,
    duration: "24 мин",
    season: "Осень",
    status: "Онгоинг",
    studio: "A-1 Pictures",
    director: "Такеши Фурута",
    source: "Манга",
    ageRating: "16+",
    description:
      "Адзуса Каннава — взрослая и крайне ответственная работница крупной компании. И поэтому, когда у них появляется новый сотрудник Ю Камегава, наша героиня считает своим священным долгом помочь ему обустроиться на новом месте. Наставить, так сказать на путь истинный! Только вот играть роль крутой всезнающей коллеги у неё совсем не выходит.",
    fullDescription:
      "Адзуса Каннава — взрослая и крайне ответственная работница крупной компании. И поэтому, когда у них появляется новый сотрудник Ю Камегава, наша героиня считает своим священным долгом помочь ему обустроиться на новом месте. Наставить, так сказать на путь истинный! Только вот играть роль крутой всезнающей коллеги у неё совсем не выходит. А всё потому, что при виде Ю... наша героиня просто тает, и буквально не может отвести от него взгляд! Но замечает ли он её чувства? И сможет ли он устоять перед такой милотой? История о неуклюжей офисной романтике между старательной сэмпай и её очаровательным коллегой.",
    nextEpisode: {
      number: 5,
      releaseDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000 + 14 * 60 * 60 * 1000 + 32 * 60 * 1000 + 15 * 1000),
    },
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!posterRef.current) return
    const rect = posterRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateY = ((x - centerX) / centerX) * 15
    const rotateX = ((centerY - y) / centerY) * 15
    posterRef.current.style.setProperty("--rotate-y", `${rotateY}deg`)
    posterRef.current.style.setProperty("--rotate-x", `${rotateX}deg`)
  }

  const handleMouseLeave = () => {
    if (!posterRef.current) return
    posterRef.current.style.setProperty("--rotate-y", "0deg")
    posterRef.current.style.setProperty("--rotate-x", "0deg")
  }

  return (
    <main className="min-h-screen bg-background text-foreground relative">
      <div className="fixed inset-0 z-0">
        <img
          src={anime.background || "/placeholder.svg"}
          alt=""
          className="w-full h-[70vh] object-cover opacity-30 blur-xl scale-110"
        />
        {/* Gradient from transparent at top to black at bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/70 via-50% to-black" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-[220px_1fr] lg:grid-cols-[260px_1fr] lg:gap-8">
          {/* Left Column: Poster + Watch Button */}
          <div className="flex flex-col items-center gap-4 md:items-start">
            <div
              ref={posterRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="poster-3d group relative overflow-hidden rounded-xl shadow-2xl cursor-pointer"
            >
              <img
                src={anime.poster || "/placeholder.svg"}
                alt={anime.title}
                className="h-auto w-[200px] object-cover sm:w-[220px] lg:w-[260px] aspect-[2/3]"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-black">
                  <Play className="h-6 w-6 fill-current pl-0.5" />
                </div>
              </div>
            </div>

            <Button
              size="lg"
              onClick={() => setShowPlayerModal(true)}
              className="w-full gap-2 rounded-xl py-5 text-base font-semibold transition-transform hover:scale-[1.02]"
            >
              <Play className="h-5 w-5 fill-current" />
              Смотреть с 1 эпизода
            </Button>
          </div>

          {/* Right Column: Info */}
          <div className="flex flex-col gap-5">
            <div>
              <h1 className="text-balance text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">{anime.title}</h1>
              <p className="mt-1 text-base text-muted-foreground">{anime.originalTitle}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1.5 rounded-lg bg-foreground px-3 py-1.5 text-background">
                <Star className="h-4 w-4 fill-current" />
                <span className="font-semibold text-sm">{anime.rating}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {anime.genres.map((genre) => (
                  <span key={genre} className="rounded-lg border border-border px-2.5 py-1 text-sm">
                    {genre}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 text-sm">
              <div>
                <p className="text-muted-foreground">Год</p>
                <p className="font-medium">{anime.year}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Сезон</p>
                <p className="font-medium">{anime.season}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Эпизоды</p>
                <p className="font-medium">{anime.episodes}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Длительность</p>
                <p className="font-medium">{anime.duration}</p>
              </div>
            </div>

            <p className="text-pretty leading-relaxed text-muted-foreground text-sm">{anime.description}</p>

            <CountdownTimer episodeNumber={anime.nextEpisode.number} releaseDate={anime.nextEpisode.releaseDate} />

            <ActionButtons
              isFavorite={isFavorite}
              onFavoriteToggle={() => setIsFavorite(!isFavorite)}
              onDetailsClick={() => setShowDetailsModal(true)}
            />
          </div>
        </div>

        <ContentTabs />

        <SimilarAnime />
      </div>

      <PlayerModal isOpen={showPlayerModal} onClose={() => setShowPlayerModal(false)} />
      <DetailsModal isOpen={showDetailsModal} onClose={() => setShowDetailsModal(false)} anime={anime} />
    </main>
  )
}
