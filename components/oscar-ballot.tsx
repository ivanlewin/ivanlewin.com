"use client"

import { useState } from "react"
import Link from "next/link"
import { categories } from "@/lib/nominees"
import { usePredictions } from "@/hooks/use-predictions"
import { useWinners } from "@/hooks/use-winners"
import { encodePredictions } from "@/lib/encoding"
import { CategoryCard } from "@/components/category-card"
import { ProgressBar } from "@/components/progress-bar"
import { ResultsSummary } from "@/components/results-summary"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Award, RotateCcw, Settings, Share2, Copy, Check } from "lucide-react"

export function OscarBallot() {
  const { predictions, setPrediction, clearPrediction, clearAll, isLoaded } =
    usePredictions()
  const { winners, isLoaded: winnersLoaded } = useWinners()
  const [shareOpen, setShareOpen] = useState(false)
  const [name, setName] = useState("")
  const [copied, setCopied] = useState(false)

  const filledCount = Object.keys(predictions).length
  const hasAnyWinners = Object.keys(winners).length > 0

  const shareUrl = typeof window !== "undefined" 
    ? `${window.location.origin}/compare?name=${encodeURIComponent(name || "Friend")}&votes=${encodePredictions(predictions)}`
    : ""

  const handleCopy = async () => {
    await navigator.clipboard.writeText(shareUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (!isLoaded || !winnersLoaded) {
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
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Award className="h-6 w-6 text-primary" />
              <h1 className="text-xl font-bold text-foreground">
                Oscars 2026
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <Dialog open={shareOpen} onOpenChange={setShareOpen}>
                <DialogTrigger asChild>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-9 w-9"
                    disabled={filledCount === 0}
                  >
                    <Share2 className="h-4 w-4" />
                    <span className="sr-only">Share predictions</span>
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Share Your Predictions</DialogTitle>
                    <DialogDescription>
                      Generate a link to share your Oscar picks with friends
                    </DialogDescription>
                  </DialogHeader>
                  <div className="flex flex-col gap-4 py-4">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="name" className="text-sm font-medium text-foreground">
                        Your Name
                      </label>
                      <Input
                        id="name"
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-foreground">
                        Share Link
                      </label>
                      <div className="flex gap-2">
                        <Input
                          readOnly
                          value={shareUrl}
                          className="flex-1 text-xs"
                        />
                        <Button onClick={handleCopy} size="icon" className="shrink-0">
                          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                        </Button>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      When your friend opens this link, they can compare their predictions against yours.
                    </p>
                  </div>
                </DialogContent>
              </Dialog>
              <Link href="/admin">
                <Button variant="outline" size="icon" className="h-9 w-9">
                  <Settings className="h-4 w-4" />
                  <span className="sr-only">Admin settings</span>
                </Button>
              </Link>
              <ThemeToggle />
              {filledCount > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={clearAll}
                  className="h-9 text-muted-foreground"
                >
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Reset
                </Button>
              )}
            </div>
          </div>
          <ProgressBar filled={filledCount} total={categories.length} />
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 py-6">
        {hasAnyWinners && (
          <div className="mb-6">
            <ResultsSummary predictions={predictions} winners={winners} />
          </div>
        )}

        <div className="flex flex-col gap-4">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              selectedNominee={predictions[category.id]}
              winner={winners[category.id]}
              onSelect={(nominee) => setPrediction(category.id, nominee)}
              onClear={() => clearPrediction(category.id)}
            />
          ))}
        </div>

        {filledCount === categories.length && !hasAnyWinners && (
          <div className="mt-8 rounded-lg border border-primary/50 bg-primary/10 p-4 text-center">
            <Award className="mx-auto mb-2 h-8 w-8 text-primary" />
            <p className="font-medium text-foreground">
              All predictions complete!
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Your picks are saved and ready for Oscar night.
            </p>
          </div>
        )}
      </main>

      <footer className="border-t border-border/50 py-6 text-center text-sm text-muted-foreground">
        <p>98th Academy Awards - March 2026</p>
      </footer>
    </div>
  )
}
