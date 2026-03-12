"use client"

import Link from "next/link"
import { categories } from "@/lib/nominees"
import { useWinners } from "@/hooks/use-winners"
import { ThemeToggle } from "@/components/theme-toggle"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Trophy, X, RotateCcw, Check } from "lucide-react"

export default function AdminPage() {
  const { winners, setWinner, clearWinner, clearAll, isLoaded } = useWinners()

  const filledCount = Object.keys(winners).length

  if (!isLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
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
                  Set Winners
                </h1>
                <p className="text-sm text-muted-foreground">
                  {filledCount} of {categories.length} announced
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              {filledCount > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={clearAll}
                  className="h-9 text-muted-foreground"
                >
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Clear All
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 py-6">
        <div className="mb-6 rounded-lg border border-primary/30 bg-primary/5 p-4">
          <p className="text-sm text-foreground">
            Select the actual winners as they are announced during the ceremony. 
            Your predictions will be scored against these results.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {categories.map((category) => {
            const winner = winners[category.id]
            
            return (
              <Card key={category.id} className="border-border/50">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <Trophy className="h-5 w-5 text-primary" />
                      <span className="text-balance">{category.name}</span>
                    </CardTitle>
                    {winner && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-foreground"
                        onClick={() => clearWinner(category.id)}
                        aria-label="Clear winner"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex flex-col gap-2">
                    {category.nominees.map((nominee) => {
                      const isWinner = winner === nominee
                      return (
                        <button
                          key={nominee}
                          onClick={() => setWinner(category.id, nominee)}
                          className={`flex min-h-[44px] items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                            isWinner
                              ? "bg-success text-success-foreground ring-2 ring-success"
                              : "bg-secondary/50 text-secondary-foreground hover:bg-secondary"
                          }`}
                        >
                          <div
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                              isWinner
                                ? "border-success-foreground bg-success-foreground"
                                : "border-muted-foreground"
                            }`}
                          >
                            {isWinner && (
                              <Check className="h-3 w-3 text-success" />
                            )}
                          </div>
                          <span className="flex-1 text-pretty">{nominee}</span>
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
          })}
        </div>
      </main>

      <footer className="border-t border-border/50 py-6 text-center text-sm text-muted-foreground">
        <p>Admin Panel - Oscar Winners 2026</p>
      </footer>
    </div>
  )
}
