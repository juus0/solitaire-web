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

  const createCardObj = (
    targetSuit: string | undefined,
    suit: string,
    name: string,
    num: number,
  ): CardProps => ({
    id: `draggable-card-${targetSuit || suit}-${num}`,
    suit: targetSuit || suit,
    number: num,
    name: name,
    containerId: "",
    flipped: false,
  })

  for (let i = 0; i < amount; i++) {
    for (let j = 1; j <= 13; j++) {
      if (j === 1) {
        cards.push(createCardObj(targetSuit, suites[i], "A", j))
      } else if (j >= 2 && j <= 10) {
        cards.push(createCardObj(targetSuit, suites[i], j.toString(), j))
      } else {
        const name = j === 11 ? "J" : j === 12 ? "Q" : "K"
        cards.push(createCardObj(targetSuit, suites[i], name, j))
      }
    }
  }

  if (noRandom) {
    return cards
  }

  return cards.sort(() => Math.random() - 0.5)
}
