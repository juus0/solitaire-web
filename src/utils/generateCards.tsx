import type { CardProps } from "../components/draggable/Card"

export const generateDraggableCards = (): CardProps[] => {
  const cards: CardProps[] = []
  const suites = ["heart", "diamond", "club", "spade"]

  for (let i = 0; i < 4; i++) {
    for (let j = 1; j <= 13; j++) {
      if (j === 1) {
        cards.push({
          id: `draggable-card-${suites[i]}-${j}`,
          suit: suites[i],
          number: j,
          name: "A",
          containerId: "",
        })
      } else if (j >= 2 && j <= 10) {
        cards.push({
          id: `draggable-card-${suites[i]}-${j}`,
          suit: suites[i],
          number: j,
          name: j.toString(),
          containerId: "",
        })
      } else {
        cards.push({
          id: `draggable-card-${suites[i]}-${j}`,
          suit: suites[i],
          number: j,
          name: j === 11 ? "J" : j === 12 ? "Q" : "K",
          containerId: "",
        })
      }
    }
  }

  return cards.sort(() => Math.random() - 0.5)
}
