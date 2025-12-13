"use client"

import { useState, useEffect } from "react"
import { X, Calendar, Film, Clock, Building2, User, BookOpen, Shield } from "lucide-react"

interface DetailsModalProps {
  isOpen: boolean
  onClose: () => void
  anime: {
    title: string
    originalTitle: string
    poster: string
    rating: number
    genres: string[]
    year: number
    episodes: number
    duration: string
    season: string
    status?: string
    studio?: string
    director?: string
    source?: string
    ageRating?: string
    fullDescription?: string
  }
}

export function DetailsModal({ isOpen, onClose, anime }: DetailsModalProps) {
  const [isAnimating, setIsAnimating] = useState(false)
  const [shouldRender, setShouldRender] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true)
      requestAnimationFrame(() => {
        setIsAnimating(true)
      })
    } else if (shouldRender) {
      setIsAnimating(false)
      const timeout = setTimeout(() => {
        setShouldRender(false)
      }, 200)
      return () => clearTimeout(timeout)
    }
  }, [isOpen, shouldRender])

  if (!shouldRender) return null

  const details = [
    { icon: <Calendar className="h-4 w-4" />, label: "Год выхода", value: `${anime.year}, ${anime.season}` },
    { icon: <Film className="h-4 w-4" />, label: "Эпизоды", value: `${anime.episodes} эп.` },
    { icon: <Clock className="h-4 w-4" />, label: "Длительность", value: anime.duration },
    { icon: <Building2 className="h-4 w-4" />, label: "Студия", value: anime.studio || "Неизвестно" },
    { icon: <User className="h-4 w-4" />, label: "Режиссёр", value: anime.director || "Неизвестно" },
    { icon: <BookOpen className="h-4 w-4" />, label: "Источник", value: anime.source || "Оригинал" },
    { icon: <Shield className="h-4 w-4" />, label: "Возраст", value: anime.ageRating || "0+" },
  ]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className={`absolute inset-0 bg-black/80 backdrop-blur-sm ${isAnimating ? "modal-backdrop-enter" : "modal-backdrop-exit"}`}
        onClick={onClose}
      />

      <div
        className={`relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-card border border-border rounded-2xl shadow-2xl ${isAnimating ? "modal-content-enter" : "modal-content-exit"}`}
      >
        {/* Header with poster background */}
        <div className="relative h-48 overflow-hidden rounded-t-2xl">
          <img
            src={anime.poster || "/placeholder.svg"}
            alt=""
            className="w-full h-full object-cover blur-xl scale-110 opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-card" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 hover:bg-black/70 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="absolute bottom-4 left-6 right-6">
            <h2 className="text-2xl font-bold">{anime.title}</h2>
            <p className="text-muted-foreground">{anime.originalTitle}</p>
          </div>
        </div>

        <div className="p-6">
          {/* Status and genres */}
          <div className="flex flex-wrap gap-2 mb-6">
            {anime.status && (
              <span className="px-3 py-1 rounded-lg bg-green-500/20 text-green-400 text-sm font-medium">
                {anime.status}
              </span>
            )}
            {anime.genres.map((genre) => (
              <span key={genre} className="px-3 py-1 rounded-lg bg-secondary text-sm">
                {genre}
              </span>
            ))}
          </div>

          {/* Description */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-3">Описание</h3>
            <p className="text-muted-foreground leading-relaxed">{anime.fullDescription || anime.description}</p>
          </div>

          {/* Details grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {details.map((detail, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-secondary/50">
                <div className="text-muted-foreground mt-0.5">{detail.icon}</div>
                <div>
                  <p className="text-xs text-muted-foreground">{detail.label}</p>
                  <p className="font-medium text-sm">{detail.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
