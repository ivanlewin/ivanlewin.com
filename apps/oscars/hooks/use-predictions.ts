"use client"

import { useState, useEffect, useCallback } from "react"

const STORAGE_KEY = "oscar-predictions-2026"

export type Predictions = Record<string, string>

export function usePredictions() {
  const [predictions, setPredictions] = useState<Predictions>({})
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        setPredictions(JSON.parse(stored))
      } catch {
        setPredictions({})
      }
    }
    setIsLoaded(true)
  }, [])

  const setPrediction = useCallback((categoryId: string, nominee: string) => {
    setPredictions((prev) => {
      const updated = { ...prev, [categoryId]: nominee }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
      return updated
    })
  }, [])

  const clearPrediction = useCallback((categoryId: string) => {
    setPredictions((prev) => {
      const updated = { ...prev }
      delete updated[categoryId]
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
      return updated
    })
  }, [])

  const clearAll = useCallback(() => {
    setPredictions({})
    localStorage.removeItem(STORAGE_KEY)
  }, [])

  return {
    predictions,
    setPrediction,
    clearPrediction,
    clearAll,
    isLoaded
  }
}
