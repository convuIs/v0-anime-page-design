"use client"

import { useEffect, useState, useRef } from "react"
import { Clock, Send } from "lucide-react"

interface CountdownTimerProps {
  episodeNumber: number
  releaseDate: Date
}

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

function AnimatedNumber({ value, label }: { value: number; label: string }) {
  const [displayValue, setDisplayValue] = useState(value)
  const [isAnimating, setIsAnimating] = useState(false)
  const prevValue = useRef(value)

  useEffect(() => {
    if (prevValue.current !== value) {
      setIsAnimating(true)
      const timeout = setTimeout(() => {
        setDisplayValue(value)
        setIsAnimating(false)
        prevValue.current = value
      }, 150)
      return () => clearTimeout(timeout)
    }
  }, [value])

  return (
    <div className="flex flex-col items-center rounded-xl bg-secondary/80 backdrop-blur-sm p-2 sm:p-3 min-w-[60px] sm:min-w-[70px]">
      <div className="relative overflow-hidden h-8 sm:h-10 flex items-center justify-center">
        <span
          className={`text-xl sm:text-2xl lg:text-3xl font-bold tabular-nums transition-all duration-300 ${
            isAnimating ? "opacity-0 -translate-y-2" : "opacity-100 translate-y-0"
          }`}
        >
          {String(displayValue).padStart(2, "0")}
        </span>
      </div>
      <span className="mt-0.5 text-[10px] sm:text-xs text-muted-foreground">{label}</span>
    </div>
  )
}

export function CountdownTimer({ episodeNumber, releaseDate }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)

    const calculateTimeLeft = () => {
      const difference = releaseDate.getTime() - new Date().getTime()

      if (difference > 0) {
        return {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        }
      }

      return { days: 0, hours: 0, minutes: 0, seconds: 0 }
    }

    setTimeLeft(calculateTimeLeft())

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000)

    return () => clearInterval(timer)
  }, [releaseDate])

  if (!mounted) {
    return (
      <div className="rounded-2xl border border-border bg-card/50 backdrop-blur-sm p-4 sm:p-5">
        <div className="h-[100px] animate-pulse bg-muted rounded-lg" />
      </div>
    )
  }

  return (
    <div className="rounded-2xl border border-border bg-card/50 backdrop-blur-sm p-4 sm:p-5">
      <div className="flex items-center gap-2 mb-3">
        <Clock className="h-4 w-4 text-muted-foreground" />
        <span className="text-xs sm:text-sm text-muted-foreground">Следующая серия</span>
        <span className="text-xs sm:text-sm font-medium">• Эпизод {episodeNumber}</span>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        {/* Countdown */}
        <div className="flex gap-2 sm:gap-3">
          <AnimatedNumber value={timeLeft.days} label="дней" />
          <AnimatedNumber value={timeLeft.hours} label="часов" />
          <AnimatedNumber value={timeLeft.minutes} label="минут" />
          <AnimatedNumber value={timeLeft.seconds} label="секунд" />
        </div>

        <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group">
          <Send className="h-4 w-4 group-hover:text-[#26A5E4] transition-colors" />
          <span className="group-hover:underline">Уведомить в Telegram</span>
        </button>
      </div>
    </div>
  )
}
