"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Trophy, Target, X } from "lucide-react"
import { categories } from "@/lib/nominees"
import type { Predictions } from "@/hooks/use-predictions"
import type { Winners } from "@/hooks/use-winners"

interface ResultsSummaryProps {
  predictions: Predictions
  winners: Winners
}

function isPredictionCorrect(prediction: string | undefined, winner?: string | string[]): boolean {
  if (!prediction || !winner) return false
  if (Array.isArray(winner)) {
    return winner.includes(prediction)
  }
  return winner === prediction
}

export function ResultsSummary({ predictions, winners }: ResultsSummaryProps) {
  const announcedCategories = Object.keys(winners).length
  
  if (announcedCategories === 0) {
    return null
  }

  let correct = 0
  let incorrect = 0

  categories.forEach((category) => {
    const winner = winners[category.id]
    const prediction = predictions[category.id]
    
    if (winner && prediction) {
      if (isPredictionCorrect(prediction, winner)) {
        correct++
      } else {
        incorrect++
      }
    }
  })

  const totalPredicted = correct + incorrect
  const percentage = totalPredicted > 0 ? Math.round((correct / totalPredicted) * 100) : 0

  return (
    <Card className="border-primary/50 bg-primary/5">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Target className="h-5 w-5 text-primary" />
          Your Results
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="flex flex-col items-center gap-1">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-success/20">
              <Trophy className="h-6 w-6 text-success" />
            </div>
            <span className="text-2xl font-bold text-foreground">{correct}</span>
            <span className="text-xs text-muted-foreground">Correct</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-destructive/20">
              <X className="h-6 w-6 text-destructive" />
            </div>
            <span className="text-2xl font-bold text-foreground">{incorrect}</span>
            <span className="text-xs text-muted-foreground">Wrong</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20">
              <span className="text-lg font-bold text-primary">{percentage}%</span>
            </div>
            <span className="text-2xl font-bold text-foreground">{totalPredicted}</span>
            <span className="text-xs text-muted-foreground">of {announcedCategories}</span>
          </div>
        </div>
        {announcedCategories < categories.length && (
          <p className="mt-4 text-center text-sm text-muted-foreground">
            {categories.length - announcedCategories} categories still to be announced
          </p>
        )}
      </CardContent>
    </Card>
  )
}
