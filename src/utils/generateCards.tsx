import type { CardProps } from "../components/draggable/Card"

export const generateDraggableCards = (
  targetSuit?: number,
  noRandom?: boolean,
): CardProps[] => {
  const cards: CardProps[] = []
  const suites = ["heart", "diamond", "club", "spade"]

  const amount = targetSuit ? 1 : 4

  for (let i = 0; i < amount; i++) {
    for (let j = 1; j <= 13; j++) {
      if (j === 1) {
        cards.push({
          id: `draggable-card-${suites[targetSuit || i]}-${j}`,
          suit: suites[targetSuit || i],
          number: j,
          name: "A",
          containerId: "",
        })
      } else if (j >= 2 && j <= 10) {
        cards.push({
          id: `draggable-card-${suites[targetSuit || i]}-${j}`,
          suit: suites[targetSuit || i],
          number: j,
          name: j.toString(),
          containerId: "",
        })
      } else {
        cards.push({
          id: `draggable-card-${suites[targetSuit || i]}-${j}`,
          suit: suites[targetSuit || i],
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
