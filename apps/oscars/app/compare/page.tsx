"use client"

import { useSearchParams } from "next/navigation"
import { Suspense, useState } from "react"
import Link from "next/link"
import { categories } from "@/lib/nominees"
import { usePredictions } from "@/hooks/use-predictions"
import { useWinners } from "@/hooks/use-winners"
import { decodePredictions } from "@/lib/encoding"
import { ThemeToggle } from "@/components/theme-toggle"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowLeft, Users, Trophy, Target, AlertCircle } from "lucide-react"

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

function CompareContent() {
  const searchParams = useSearchParams()
  const { predictions, isLoaded } = usePredictions()
  const { winners, isLoaded: winnersLoaded } = useWinners()
  const [manualUrl, setManualUrl] = useState("")
  const [error, setError] = useState("")

  const friendName = searchParams.get("name") || "Friend"
  const encodedVotes = searchParams.get("votes") || ""
  const friendPredictions = decodePredictions(encodedVotes)

  const hasComparison = encodedVotes.length === categories.length

  const handleLoadUrl = () => {
    try {
      const url = new URL(manualUrl)
      const name = url.searchParams.get("name")
      const votes = url.searchParams.get("votes")
      
      if (!votes || votes.length !== categories.length) {
        setError("Invalid share link. Please check and try again.")
        return
      }
      
      window.location.href = `/compare?name=${encodeURIComponent(name || "Friend")}&votes=${votes}`
    } catch {
      setError("Invalid URL format. Please paste a valid share link.")
    }
  }

  if (!isLoaded || !winnersLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  // Calculate scores
  const hasAnyWinners = Object.keys(winners).length > 0
  let myCorrect = 0
  let friendCorrect = 0
  let myTotal = 0
  let friendTotal = 0

  if (hasAnyWinners) {
    categories.forEach((category) => {
      const winner = winners[category.id]
      if (winner) {
        if (predictions[category.id]) {
          myTotal++
          if (isPredictionCorrect(predictions[category.id], winner)) myCorrect++
        }
        if (friendPredictions[category.id]) {
          friendTotal++
          if (isPredictionCorrect(friendPredictions[category.id], winner)) friendCorrect++
        }
      }
    })
  }

  // Count agreements
  let agreements = 0
  categories.forEach((category) => {
    if (predictions[category.id] && friendPredictions[category.id]) {
      if (predictions[category.id] === friendPredictions[category.id]) {
        agreements++
      }
    }
  })

  if (!hasComparison) {
    return (
      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-10 border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
          <div className="mx-auto max-w-2xl px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Link href="/">
                  <Button variant="ghost" size="icon" className="h-9 w-9">
                    <ArrowLeft className="h-4 w-4" />
                    <span className="sr-only">Back to ballot</span>
                  </Button>
                </Link>
                <h1 className="text-xl font-bold text-foreground">
                  Compare Predictions
                </h1>
              </div>
              <ThemeToggle />
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-2xl px-4 py-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                Enter a Share Link
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <p className="text-sm text-muted-foreground">
                Paste a friend&apos;s share link to compare your Oscar predictions against theirs.
              </p>
              <div className="flex flex-col gap-2">
                <Input
                  placeholder="Paste share link here..."
                  value={manualUrl}
                  onChange={(e) => {
                    setManualUrl(e.target.value)
                    setError("")
                  }}
                />
                {error && (
                  <p className="flex items-center gap-1 text-sm text-destructive">
                    <AlertCircle className="h-4 w-4" />
                    {error}
                  </p>
                )}
              </div>
              <Button onClick={handleLoadUrl} disabled={!manualUrl}>
                Load Predictions
              </Button>
            </CardContent>
          </Card>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-10 border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="mx-auto max-w-2xl px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link href="/">
                <Button variant="ghost" size="icon" className="h-9 w-9">
                  <ArrowLeft className="h-4 w-4" />
                  <span className="sr-only">Back to ballot</span>
                </Button>
              </Link>
              <div>
                <h1 className="text-xl font-bold text-foreground">
                  You vs {friendName}
                </h1>
                <p className="text-sm text-muted-foreground">
                  Comparing Oscar predictions
                </p>
              </div>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 py-6">
        {/* Score comparison */}
        <Card className="mb-6 border-primary/50 bg-primary/5">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Target className="h-5 w-5 text-primary" />
              {hasAnyWinners ? "Score Comparison" : "Prediction Agreement"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {hasAnyWinners ? (
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="flex flex-col items-center gap-1 rounded-lg bg-background p-4">
                  <span className="text-sm text-muted-foreground">You</span>
                  <span className="text-3xl font-bold text-foreground">{myCorrect}</span>
                  <span className="text-xs text-muted-foreground">of {myTotal} correct</span>
                </div>
                <div className="flex flex-col items-center gap-1 rounded-lg bg-background p-4">
                  <span className="text-sm text-muted-foreground">{friendName}</span>
                  <span className="text-3xl font-bold text-foreground">{friendCorrect}</span>
                  <span className="text-xs text-muted-foreground">of {friendTotal} correct</span>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/20">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <span className="text-3xl font-bold text-foreground">{agreements}</span>
                <span className="text-sm text-muted-foreground">
                  categories where you both picked the same nominee
                </span>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Category comparisons */}
        <div className="flex flex-col gap-4">
          {categories.map((category) => {
            const myPick = predictions[category.id]
            const theirPick = friendPredictions[category.id]
            const winner = winners[category.id]
            const sameChoice = myPick && theirPick && myPick === theirPick

            return (
              <Card key={category.id} className={`border-border/50 ${sameChoice ? "ring-1 ring-primary/30" : ""}`}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <Trophy className="h-5 w-5 shrink-0 text-primary" />
                      <span className="text-balance">{category.name}</span>
                    </CardTitle>
                    {sameChoice && (
                      <span className="rounded-full bg-primary/20 px-2 py-1 text-xs text-primary">
                        Same pick
                      </span>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex flex-col gap-2">
                    {category.nominees.map((nominee) => {
                      const isMyPick = myPick === nominee
                      const isTheirPick = theirPick === nominee
                      const isWinner = isNomineeWinner(nominee, winner)

                      let bgClass = "bg-secondary/50 text-secondary-foreground"
                      if (isWinner) {
                        bgClass = "bg-success text-success-foreground ring-2 ring-success"
                      } else if (isMyPick) {
                        bgClass = "bg-primary text-primary-foreground"
                      }

                      return (
                        <div
                          key={nominee}
                          className={`flex min-h-[44px] items-center gap-3 rounded-lg px-3 py-2 text-sm ${bgClass}`}
                        >
                          <span className="flex-1 text-pretty">{nominee}</span>
                          <div className="flex items-center gap-2">
                            {isMyPick && (
                              <span className="rounded bg-background/20 px-1.5 py-0.5 text-xs">
                                You
                              </span>
                            )}
                            {isTheirPick && (
                              <span className="rounded bg-accent/30 px-1.5 py-0.5 text-xs">
                                {friendName}
                              </span>
                            )}
                            {isWinner && (
                              <Trophy className="h-4 w-4" />
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </main>

      <footer className="border-t border-border/50 py-6 text-center text-sm text-muted-foreground">
        <p>98th Academy Awards - March 2026</p>
      </footer>
    </div>
  )
}

export default function ComparePage() {
  return (
    <Suspense fallback={
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    }>
      <CompareContent />
    </Suspense>
  )
}
