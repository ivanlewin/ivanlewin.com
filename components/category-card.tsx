"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check, Trophy, X } from "lucide-react"
import type { Category } from "@/lib/nominees"

interface CategoryCardProps {
  category: Category
  selectedNominee: string | undefined
  onSelect: (nominee: string) => void
  onClear: () => void
}

export function CategoryCard({
  category,
  selectedNominee,
  onSelect,
  onClear
}: CategoryCardProps) {
  return (
    <Card className="border-border/50">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Trophy className="h-5 w-5 text-primary" />
            <span className="text-balance">{category.name}</span>
          </CardTitle>
          {selectedNominee && (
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
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex flex-col gap-2">
          {category.nominees.map((nominee) => {
            const isSelected = selectedNominee === nominee
            return (
              <button
                key={nominee}
                onClick={() => onSelect(nominee)}
                className={`flex min-h-[44px] items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                  isSelected
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary/50 text-secondary-foreground hover:bg-secondary"
                }`}
              >
                <div
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                    isSelected
                      ? "border-primary-foreground bg-primary-foreground"
                      : "border-muted-foreground"
                  }`}
                >
                  {isSelected && (
                    <Check className="h-3 w-3 text-primary" />
                  )}
                </div>
                <span className="text-pretty">{nominee}</span>
              </button>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
