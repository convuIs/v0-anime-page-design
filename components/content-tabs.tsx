"use client"

import type React from "react"
import { useState } from "react"
import { Play, MessageSquare, ImageIcon, Heart, Send } from "lucide-react"
import { Button } from "@/components/ui/button"

type TabId = "episodes" | "comments" | "screenshots"

interface Tab {
  id: TabId
  label: string
  icon: React.ReactNode
}

const tabs: Tab[] = [
  { id: "episodes", label: "Эпизоды", icon: <Play className="h-4 w-4" /> },
  { id: "comments", label: "Комментарии", icon: <MessageSquare className="h-4 w-4" /> },
  { id: "screenshots", label: "Кадры", icon: <ImageIcon className="h-4 w-4" /> },
]

const episodes = [
  { number: 1, title: "Начало", duration: "24:00", watched: true },
  { number: 2, title: "Новый коллега", duration: "24:00", watched: true },
  { number: 3, title: "Первое задание", duration: "24:00", watched: true },
  { number: 4, title: "Обед вместе", duration: "24:00", watched: false },
  { number: 5, title: "Скоро", duration: "24:00", watched: false, upcoming: true },
]

const screenshots = [
  "/anime-screenshot-manga-reading-scene.jpg",
  "/anime-screenshot-dark-room-character.jpg",
  "/anime-screenshot-cobblestone-street.jpg",
  "/anime-screenshot-european-town-buildings.jpg",
  "/anime-screenshot-couple-cafe-scene.jpg",
  "/anime-screenshot-romantic-moment.jpg",
]

const initialComments = [
  {
    id: 1,
    user: "AnimeFan123",
    text: "Очень милое аниме! Персонажи отлично прописаны.",
    date: "2 часа назад",
    likes: 24,
  },
  {
    id: 2,
    user: "OtakuMaster",
    text: "Жду новые серии с нетерпением, сюжет интригует!",
    date: "5 часов назад",
    likes: 18,
  },
  { id: 3, user: "SenpaiLover", text: "Романтика на высоте, рекомендую всем!", date: "1 день назад", likes: 42 },
]

export function ContentTabs() {
  const [activeTab, setActiveTab] = useState<TabId>("episodes")
  const [comments, setComments] = useState(initialComments)
  const [newComment, setNewComment] = useState("")

  const handleAddComment = () => {
    if (!newComment.trim()) return
    const comment = {
      id: Date.now(),
      user: "Вы",
      text: newComment,
      date: "Только что",
      likes: 0,
    }
    setComments([comment, ...comments])
    setNewComment("")
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleAddComment()
    }
  }

  return (
    <div className="mt-10">
      {/* Tab Headers */}
      <div className="flex gap-1 border-b border-border overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors whitespace-nowrap ${
              activeTab === tab.id
                ? "text-foreground border-b-2 border-foreground -mb-px"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {activeTab === "episodes" && (
          <div className="space-y-2">
            {episodes.map((ep) => (
              <div
                key={ep.number}
                className={`flex items-center justify-between rounded-xl px-4 py-3 transition-colors ${
                  ep.upcoming ? "bg-secondary/50 border border-border" : "bg-secondary hover:bg-accent"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-lg text-sm font-medium ${
                      ep.watched ? "bg-foreground text-background" : "bg-muted"
                    }`}
                  >
                    {ep.number}
                  </div>
                  <div>
                    <p className="font-medium text-sm">{ep.title}</p>
                    <p className="text-xs text-muted-foreground">{ep.duration}</p>
                  </div>
                </div>
                {ep.upcoming ? (
                  <span className="text-xs text-muted-foreground">Скоро</span>
                ) : (
                  <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-foreground text-background hover:bg-foreground/90 transition-colors">
                    <Play className="h-4 w-4 fill-current" />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {activeTab === "comments" && (
          <div className="space-y-4">
            <div className="flex gap-3 items-start">
              <div className="flex-1">
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Напишите комментарий..."
                  className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-sm resize-none min-h-[80px] focus:outline-none focus:ring-2 focus:ring-foreground/20 placeholder:text-muted-foreground"
                />
              </div>
              <Button
                onClick={handleAddComment}
                size="icon"
                className="h-10 w-10 rounded-xl shrink-0"
                disabled={!newComment.trim()}
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>

            {/* Comments list */}
            {comments.map((comment) => (
              <div key={comment.id} className="rounded-xl bg-secondary p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-sm">{comment.user}</span>
                  <span className="text-xs text-muted-foreground">{comment.date}</span>
                </div>
                <p className="text-sm text-muted-foreground">{comment.text}</p>
                <button className="mt-2 flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
                  <Heart className="h-3.5 w-3.5" />
                  {comment.likes}
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === "screenshots" && (
          <div>
            <h3 className="text-lg font-medium mb-4">Кадры</h3>
            <div className="flex gap-3 overflow-x-auto pb-4 -mx-4 px-4">
              {screenshots.map((src, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 overflow-hidden rounded-xl cursor-pointer hover:opacity-80 transition-opacity"
                >
                  <img
                    src={src || "/placeholder.svg"}
                    alt={`Screenshot ${i + 1}`}
                    className="h-[140px] w-[250px] object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
