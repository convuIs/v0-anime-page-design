"use client"

import { useState, useEffect } from "react"
import { X, Play, Monitor } from "lucide-react"

interface PlayerModalProps {
  isOpen: boolean
  onClose: () => void
}

const players = [
  { id: "kodik", name: "Kodik", quality: "1080p", icon: <Monitor className="h-5 w-5" /> },
  { id: "aniboom", name: "Aniboom", quality: "720p", icon: <Monitor className="h-5 w-5" /> },
  { id: "sibnet", name: "Sibnet", quality: "480p", icon: <Monitor className="h-5 w-5" /> },
  { id: "vk", name: "VK Video", quality: "1080p", icon: <Monitor className="h-5 w-5" /> },
]

export function PlayerModal({ isOpen, onClose }: PlayerModalProps) {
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

  const handlePlayerSelect = (playerId: string) => {
    console.log(`Selected player: ${playerId}`)
    onClose()
  }

  const handleClose = () => {
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop with animation */}
      <div
        className={`absolute inset-0 bg-black/80 backdrop-blur-sm ${isAnimating ? "modal-backdrop-enter" : "modal-backdrop-exit"}`}
        onClick={handleClose}
      />

      {/* Modal with animation */}
      <div
        className={`relative z-10 w-full max-w-md mx-4 bg-card border border-border rounded-2xl p-6 shadow-2xl ${isAnimating ? "modal-content-enter" : "modal-content-exit"}`}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Выберите плеер</h2>
          <button
            onClick={handleClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-secondary transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-3">
          {players.map((player) => (
            <button
              key={player.id}
              onClick={() => handlePlayerSelect(player.id)}
              className="flex items-center justify-between w-full px-4 py-4 rounded-xl bg-secondary hover:bg-accent transition-colors group"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-foreground/10 text-foreground">
                  {player.icon}
                </div>
                <div className="text-left">
                  <p className="font-medium">{player.name}</p>
                  <p className="text-xs text-muted-foreground">Качество: {player.quality}</p>
                </div>
              </div>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-foreground text-background opacity-0 group-hover:opacity-100 transition-opacity">
                <Play className="h-4 w-4 fill-current" />
              </div>
            </button>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-border">
          <p className="text-xs text-muted-foreground text-center">Выберите плеер для просмотра аниме</p>
        </div>
      </div>
    </div>
  )
}
