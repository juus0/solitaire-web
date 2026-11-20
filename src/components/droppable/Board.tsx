import { useState } from "react"
import type { Draggable } from "@dnd-kit/dom"
import { DragDropProvider } from "@dnd-kit/react"
import { generateDraggableCards } from "../../utils/generateCards"
import Card, { type CardProps } from "../draggable/Card"
import DroppableArea from "./DroppableArea"
import DroppableAreaBottom from "./DroppableAreaBottom"
import DroppableAreaTopRight from "./DroppableAreaTopRight"

const Board = () => {
  const cards = generateDraggableCards()

  const c1 = cards.splice(0, 1)
  const c2 = cards.splice(0, 2)
  const c3 = cards.splice(0, 3)
  const c4 = cards.splice(0, 4)
  const c5 = cards.splice(0, 5)
  const c6 = cards.splice(0, 6)
  const c7 = cards.splice(0, 7)
  const c8 = cards

  const [containers, setContainer] = useState<Record<string, CardProps[]>>({
    mainContainer: c8,
    selectedContainer: [],
    cardContainer1: [],
    cardContainer2: [],
    cardContainer3: [],
    cardContainer4: [],
    bottomContainer1: c1,
    bottomContainer2: c2,
    bottomContainer3: c3,
    bottomContainer4: c4,
    bottomContainer5: c5,
    bottomContainer6: c6,
    bottomContainer7: c7,
  })

  const [draggingTarget, setDraggingTarget] = useState<null | {
    source: Draggable | null
    container: string
  }>(null)

  const transformContainerId = (containerId: string): string => {
    const items = containerId.split("-")

    const tempItems = items.map((item, index) => {
      if (index === 1) {
        const firstLetter = item.charAt(0).toUpperCase()
        const text = item.substring(1)
        return `${firstLetter}${text}`
      }
      return item
    })

    return tempItems.join("")
  }

  return (
    <DragDropProvider
      onDragEnd={(e) => {
        if (e.canceled) {
          return
        }

        const { target } = e.operation

        if (target?.id.toString().includes("card-container")) {
          const sourceContainerId = transformContainerId(
            draggingTarget?.container || "",
          )
          const targetContainerId = transformContainerId(target?.id.toString())
          const tempContainerItems = containers[sourceContainerId]

          setContainer((prev) => {
            const targetItems = [...prev[targetContainerId]]
            const sourceItems = prev[sourceContainerId].filter(
              ({ id }) => id !== draggingTarget?.source?.data.cardId,
            )
            const movedItem = prev[sourceContainerId].find(
              ({ id }) => id === draggingTarget?.source?.data.cardId,
            )
            const itemIndex = tempContainerItems.findIndex(
              ({ id }) => id === draggingTarget?.source?.data.cardId,
            )

            if (movedItem) {
              if (!targetItems.length) {
                targetItems.splice(itemIndex, 0, movedItem)
              } else if (
                targetItems[targetItems.length - 1].number <
                  draggingTarget?.source?.data.number &&
                targetItems[targetItems.length - 1].suit ===
                  draggingTarget?.source?.data.suit
              ) {
                targetItems.splice(itemIndex, 0, movedItem)
              } else {
                return prev
              }
            }

            return {
              ...prev,
              [sourceContainerId]: sourceItems,
              [targetContainerId]: targetItems,
            }
          })
        }

        if (target?.id.toString().includes("bottom-container")) {
          //
        }
      }}
      onDragStart={({ operation }) => {
        const { source } = operation

        setDraggingTarget({
          source,
          container: source?.data.sourceContainerId,
        })
      }}
    >
      <div style={{ display: "flex", gap: 10 }}>
        <div style={{ display: "flex", gap: 10 }}>
          <div
            style={{
              width: 200,
              padding: 10,
              border: "1px solid blue",
              marginTop: 20,
            }}
          >
            {containers.mainContainer.map(({ id, suit, number, name }) => (
              <Card
                id={id}
                key={suit + number}
                suit={suit}
                number={number}
                name={name}
                containerId={"main-area"}
              />
            ))}
          </div>
          <DroppableArea id="droppable-area-2">
            <></>
            Show card
          </DroppableArea>
          <div style={{ width: 200, padding: 10 }} />
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <DroppableAreaTopRight id="card-container-1">
            {containers.cardContainer1.map(({ id, suit, number, name }) => (
              <Card
                id={id}
                key={suit + number}
                suit={suit}
                number={number}
                name={name}
                containerId={"card-container-1"}
              />
            ))}
          </DroppableAreaTopRight>
          <DroppableAreaTopRight id="card-container-2">
            {containers.cardContainer2.map(({ id, suit, number, name }) => (
              <Card
                id={id}
                key={suit + number}
                suit={suit}
                number={number}
                name={name}
                containerId={"card-container-2"}
              />
            ))}
          </DroppableAreaTopRight>
          <DroppableAreaTopRight id="card-container-3">
            {containers.cardContainer3.map(({ id, suit, number, name }) => (
              <Card
                id={id}
                key={suit + number}
                suit={suit}
                number={number}
                name={name}
                containerId={"card-container-3"}
              />
            ))}
          </DroppableAreaTopRight>
          <DroppableAreaTopRight id="card-container-4">
            {containers.cardContainer4.map(({ id, suit, number, name }) => (
              <Card
                id={id}
                key={suit + number}
                suit={suit}
                number={number}
                name={name}
                containerId={"card-container-4"}
              />
            ))}
          </DroppableAreaTopRight>
        </div>
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        <DroppableAreaBottom id="bottom-container-1">
          {containers.bottomContainer1.map(({ id, suit, number, name }) => (
            <Card
              id={id}
              key={suit + number}
              suit={suit}
              number={number}
              name={name}
              containerId={"bottom-container-1"}
            />
          ))}
        </DroppableAreaBottom>
        <DroppableAreaBottom id="bottom-container-2">
          {containers.bottomContainer2.map(({ id, suit, number, name }) => (
            <Card
              id={id}
              key={suit + number}
              suit={suit}
              number={number}
              name={name}
              containerId={"bottom-container-2"}
            />
          ))}
        </DroppableAreaBottom>
        <DroppableAreaBottom id="bottom-container-3">
          {containers.bottomContainer3.map(({ id, suit, number, name }) => (
            <Card
              id={id}
              key={suit + number}
              suit={suit}
              number={number}
              name={name}
              containerId={"bottom-container-3"}
            />
          ))}
        </DroppableAreaBottom>
        <DroppableAreaBottom id="bottom-container-4">
          {containers.bottomContainer4.map(({ id, suit, number, name }) => (
            <Card
              id={id}
              key={suit + number}
              suit={suit}
              number={number}
              name={name}
              containerId={"bottom-container-4"}
            />
          ))}
        </DroppableAreaBottom>
        <DroppableAreaBottom id="bottom-container-5">
          {containers.bottomContainer5.map(({ id, suit, number, name }) => (
            <Card
              id={id}
              key={suit + number}
              suit={suit}
              number={number}
              name={name}
              containerId={"bottom-container-5"}
            />
          ))}
        </DroppableAreaBottom>
        <DroppableAreaBottom id="bottom-container-6">
          {containers.bottomContainer6.map(({ id, suit, number, name }) => (
            <Card
              id={id}
              key={suit + number}
              suit={suit}
              number={number}
              name={name}
              containerId={"bottom-container-6"}
            />
          ))}
        </DroppableAreaBottom>
        <DroppableAreaBottom id="bottom-container-7">
          {containers.bottomContainer7.map(({ id, suit, number, name }) => (
            <Card
              id={id}
              key={suit + number}
              suit={suit}
              number={number}
              name={name}
              containerId={"bottom-container-7"}
            />
          ))}
        </DroppableAreaBottom>
      </div>
    </DragDropProvider>
  )
}

export default Board
