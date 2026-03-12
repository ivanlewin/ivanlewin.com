import { categories, type Category } from "./nominees"
import type { Predictions } from "@/hooks/use-predictions"

// Each category has a fixed set of nominees (max ~10)
// We encode each prediction as a single digit (0-9) representing the nominee index
// Categories without predictions are represented by "-"

export function encodePredictions(predictions: Predictions): string {
  return categories
    .map((category) => {
      const selected = predictions[category.id]
      if (!selected) return "-"
      const index = category.nominees.indexOf(selected)
      return index === -1 ? "-" : index.toString(36) // 0-9, a-z for larger lists
    })
    .join("")
}

export function decodePredictions(encoded: string): Predictions {
  const predictions: Predictions = {}
  
  if (!encoded || encoded.length !== categories.length) {
    return predictions
  }

  categories.forEach((category, i) => {
    const char = encoded[i]
    if (char && char !== "-") {
      const index = parseInt(char, 36)
      if (index >= 0 && index < category.nominees.length) {
        predictions[category.id] = category.nominees[index]
      }
    }
  })

  return predictions
}

export function generateShareUrl(name: string, predictions: Predictions): string {
  const encoded = encodePredictions(predictions)
  const params = new URLSearchParams({
    name: name,
    votes: encoded
  })
  return `/compare?${params.toString()}`
}
