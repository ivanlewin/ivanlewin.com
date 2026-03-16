"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check, Trophy, X, CircleCheck, CircleX } from "lucide-react"
import type { Category } from "@/lib/nominees"

interface CategoryCardProps {
  category: Category
  selectedNominee: string | undefined
  winner?: string | string[] | undefined
  onSelect: (nominee: string) => void
  onClear: () => void
  readOnly?: boolean
  comparisonNominee?: string | undefined
  comparisonName?: string
}

function isNomineeWinner(nominee: string, winner?: string | string[]): boolean {
  if (!winner) return false
  if (Array.isArray(winner)) {
    return winner.includes(nominee)
  }
  return winner === nominee
}

function isPredictionCorrect(prediction: string | undefined, winner?: string | string[]): boolean {
  if (!prediction || !winner) return false
  if (Array.isArray(winner)) {
    return winner.includes(prediction)
  }
  return winner === prediction
}

export function CategoryCard({
  category,
  selectedNominee,
  winner,
  onSelect,
  onClear,
  readOnly = false,
  comparisonNominee,
  comparisonName
}: CategoryCardProps) {
  const hasWinner = !!winner
  const isCorrect = hasWinner && isPredictionCorrect(selectedNominee, winner)
  const isIncorrect = hasWinner && selectedNominee && !isPredictionCorrect(selectedNominee, winner)

  return (
    <Card className="border-border/50">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Trophy className="h-5 w-5 shrink-0 text-primary" />
            <span className="text-balance">{category.name}</span>
          </CardTitle>
          <div className="flex items-center gap-2">
            {hasWinner && selectedNominee && (
              <span
                className={`flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${
                  isCorrect
                    ? "bg-success/20 text-success"
                    : "bg-destructive/20 text-destructive"
                }`}
              >
                {isCorrect ? (
                  <>
                    <CircleCheck className="h-3 w-3" />
                    Correct
                  </>
                ) : (
                  <>
                    <CircleX className="h-3 w-3" />
                    Wrong
                  </>
                )}
              </span>
            )}
            {!readOnly && selectedNominee && (
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-muted-foreground hover:text-foreground"
                onClick={onClear}
                aria-label="Clear selection"
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex flex-col gap-2">
          {category.nominees.map((nominee) => {
            const isSelected = selectedNominee === nominee
            const isWinner = isNomineeWinner(nominee, winner)
            const isComparisonPick = comparisonNominee === nominee
            
            return (
              <button
                key={nominee}
                onClick={() => !readOnly && onSelect(nominee)}
                disabled={readOnly}
                className={`relative flex min-h-[44px] items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                  isWinner
                    ? "bg-success text-success-foreground ring-2 ring-success"
                    : isSelected
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary/50 text-secondary-foreground hover:bg-secondary"
                } ${readOnly ? "cursor-default" : "cursor-pointer"}`}
              >
                <div
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                    isWinner
                      ? "border-success-foreground bg-success-foreground"
                      : isSelected
                      ? "border-primary-foreground bg-primary-foreground"
                      : "border-muted-foreground"
                  }`}
                >
                  {(isSelected || isWinner) && (
                    <Check className={`h-3 w-3 ${isWinner ? "text-success" : "text-primary"}`} />
                  )}
                </div>
                <span className="flex-1 text-pretty">{nominee}</span>
                {isComparisonPick && (
                  <span className="rounded bg-accent/30 px-1.5 py-0.5 text-xs text-accent-foreground">
                    {comparisonName}
                  </span>
                )}
                {isWinner && (
                  <Trophy className="h-4 w-4 text-success-foreground" />
                )}
              </button>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
