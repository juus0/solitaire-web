import { describe, expect, it, vi } from "vitest"
import { generateDraggableCards } from "../utils/generateCards"
import { CardSuit } from "../types/Card"

describe("Generate draggable cards", () => {
  it("returns 52 cards with unique ids", () => {
    const cards = generateDraggableCards()

    expect(cards).toHaveLength(52)
    expect(new Set(cards.map((c) => c.id)).size).toBe(52)
  })

  it.each([
    [1, "A"],
    [2, "2"],
    [11, "J"],
    [12, "Q"],
    [13, "K"],
  ])("Number matches text -> %i as %s", (number, name) => {
    const matches = generateDraggableCards().filter(
      (card) => card.number === number,
    )

    expect(matches).toHaveLength(4)
    expect(matches.every((card) => card.name === name)).toBe(true)
  })

  it("Builds correct card id", () => {
    const cards = generateDraggableCards()

    cards.forEach(({ id, suit, number, containerId }) => {
      expect(id).toBe(`draggable-card-${suit}-${number}`)
      expect(containerId).toBe("")
    })
  })

  it("Return only cards with heart suit", () => {
    const cards = generateDraggableCards(CardSuit.Heart, true)

    cards.forEach(({ suit }) => {
      expect(suit).toBe("heart")
    })
  })

  it("Test random suffle with Math.random", () => {
    const random = vi.spyOn(Math, "random")

    generateDraggableCards()

    expect(random).toHaveBeenCalled()
  })
})
