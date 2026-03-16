import { winners, isWinner, getWinner } from "@/lib/winners"

export type Winners = Record<string, string | string[]>

export function useWinners() {
  return {
    winners,
    isWinner,
    getWinner,
    isLoaded: true
  }
}
