"use client"

import { Button } from "@/components/ui/button"
import { Users, Bell, Info, Heart, Share2 } from "lucide-react"

interface ActionButtonsProps {
  isFavorite: boolean
  onFavoriteToggle: () => void
  onDetailsClick: () => void
}

export function ActionButtons({ isFavorite, onFavoriteToggle, onDetailsClick }: ActionButtonsProps) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
      <Button variant="outline" className="flex-col gap-1 rounded-xl py-3 h-auto bg-transparent border-border">
        <Users className="h-4 w-4" />
        <span className="text-xs">Вместе</span>
      </Button>

      <Button variant="outline" className="flex-col gap-1 rounded-xl py-3 h-auto bg-transparent border-border">
        <Bell className="h-4 w-4" />
        <span className="text-xs">Уведомления</span>
      </Button>

      <Button
        variant="outline"
        className="flex-col gap-1 rounded-xl py-3 h-auto bg-transparent border-border"
        onClick={onDetailsClick}
      >
        <Info className="h-4 w-4" />
        <span className="text-xs">Подробности</span>
      </Button>

      <Button
        variant="outline"
        className={`flex-col gap-1 rounded-xl py-3 h-auto transition-colors border-border ${
          isFavorite ? "bg-foreground text-background hover:bg-foreground/90" : "bg-transparent"
        }`}
        onClick={onFavoriteToggle}
      >
        <Heart className={`h-4 w-4 ${isFavorite ? "fill-current" : ""}`} />
        <span className="text-xs">В избранное</span>
      </Button>

      <Button
        variant="outline"
        className="flex-col gap-1 rounded-xl py-3 h-auto col-span-2 sm:col-span-1 bg-transparent border-border"
      >
        <Share2 className="h-4 w-4" />
        <span className="text-xs">Поделиться</span>
      </Button>
    </div>
  )
}
