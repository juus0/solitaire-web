import type { CardProps } from "../components/draggable/Card"
import { CardSuit, type CardSuitType } from "../types/Card"

export const generateDraggableCards = (
  targetSuit?: string,
  noRandom?: boolean,
): CardProps[] => {
  const cards: CardProps[] = []
  const suites: CardSuitType[] = [
    CardSuit.Heart,
    CardSuit.Diamond,
    CardSuit.Club,
    CardSuit.Spade,
  ]

  const amount = targetSuit ? 1 : 4

  for (let i = 0; i < amount; i++) {
    for (let j = 1; j <= 13; j++) {
      if (j === 1) {
        cards.push({
          id: `draggable-card-${targetSuit || suites[i]}-${j}`,
          suit: targetSuit || suites[i],
          number: j,
          name: "A",
          containerId: "",
        })
      } else if (j >= 2 && j <= 10) {
        cards.push({
          id: `draggable-card-${targetSuit || suites[i]}-${j}`,
          suit: targetSuit || suites[i],
          number: j,
          name: j.toString(),
          containerId: "",
        })
      } else {
        cards.push({
          id: `draggable-card-${targetSuit || suites[i]}-${j}`,
          suit: targetSuit || suites[i],
          number: j,
          name: j === 11 ? "J" : j === 12 ? "Q" : "K",
          containerId: "",
        })
      }
    }
  }

  if (noRandom) {
    return cards
  }

  return cards.sort(() => Math.random() - 0.5)
}
