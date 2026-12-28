"use client"

interface ProgressBarProps {
  filled: number
  total: number
}

export function ProgressBar({ filled, total }: ProgressBarProps) {
  const percentage = total > 0 ? (filled / total) * 100 : 0

  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="text-muted-foreground">Predictions made</span>
        <span className="font-medium text-foreground">
          {filled} / {total}
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
        <div
          className="h-full bg-primary transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}
