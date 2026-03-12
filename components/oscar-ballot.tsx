"use client"

import { categories } from "@/lib/nominees"
import { usePredictions } from "@/hooks/use-predictions"
import { CategoryCard } from "@/components/category-card"
import { ProgressBar } from "@/components/progress-bar"
import { Button } from "@/components/ui/button"
import { Award, RotateCcw } from "lucide-react"

export function OscarBallot() {
  const { predictions, setPrediction, clearPrediction, clearAll, isLoaded } =
    usePredictions()

  const filledCount = Object.keys(predictions).length

  if (!isLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center">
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
          <ProgressBar filled={filledCount} total={categories.length} />
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 py-6">
        <div className="flex flex-col gap-4">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              selectedNominee={predictions[category.id]}
              onSelect={(nominee) => setPrediction(category.id, nominee)}
              onClear={() => clearPrediction(category.id)}
            />
          ))}
        </div>

        {filledCount === categories.length && (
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
        <p>98th Academy Awards • March 2026</p>
      </footer>
    </div>
  )
}
