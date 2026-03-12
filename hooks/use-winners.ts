"use client"

import { useState, useEffect, useCallback } from "react"

const STORAGE_KEY = "oscar-winners-2026"

export type Winners = Record<string, string>

export function useWinners() {
  const [winners, setWinners] = useState<Winners>({})
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        setWinners(JSON.parse(stored))
      } catch {
        setWinners({})
      }
    }
    setIsLoaded(true)
  }, [])

  const setWinner = useCallback((categoryId: string, nominee: string) => {
    setWinners((prev) => {
      const updated = { ...prev, [categoryId]: nominee }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
      return updated
    })
  }, [])

  const clearWinner = useCallback((categoryId: string) => {
    setWinners((prev) => {
      const updated = { ...prev }
      delete updated[categoryId]
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
      return updated
    })
  }, [])

  const clearAll = useCallback(() => {
    setWinners({})
    localStorage.removeItem(STORAGE_KEY)
  }, [])

  return {
    winners,
    setWinner,
    clearWinner,
    clearAll,
    isLoaded
  }
}
