import { useState, type ReactElement } from "react"
import type { DragEndEvent, Draggable } from "@dnd-kit/dom"
import { DragDropProvider } from "@dnd-kit/react"
import { generateDraggableCards } from "../../utils/generateCards"
import Card, { type CardProps } from "../draggable/Card"
import DroppableArea from "./DroppableArea"
import DroppableAreaBottom from "./DroppableAreaBottom"
import DroppableAreaTopRight from "./DroppableAreaTopRight"
import { CardRotation } from "../../types/Card"
import {
  BoardContainerPos,
  BottomContainerIdValue,
  TopContainerIdValue,
  TopContainerArrayId,
  type BoardContainerPosType,
  BottomContainerArrayId,
  activeContainerIdValue,
  mainContainerIdValue,
} from "../../types/Board"
import styled from "styled-components"

const generateInitialContainers = (cards: CardProps[]) => {
  let offset = 0
  const takeCards = (amount: number) => {
    const tempCards = cards.splice(offset, amount)
    offset += amount
    return tempCards
  }

  return {
    mainContainer: cards,
    selectedContainer: [],
    cardContainer1: [],
    cardContainer2: [],
    cardContainer3: [],
    cardContainer4: [],
    bottomContainer1: takeCards(1),
    bottomContainer2: takeCards(2),
    bottomContainer3: takeCards(3),
    bottomContainer4: takeCards(4),
    bottomContainer5: takeCards(5),
    bottomContainer6: takeCards(6),
    bottomContainer7: takeCards(7),
  }
}

const Board = () => {
  const [containers, setContainer] = useState<Record<string, CardProps[]>>(
    generateInitialContainers(generateDraggableCards()),
  )

  const [draggingTarget, setDraggingTarget] = useState<null | {
    source: Draggable | null
    container: string
  }>(null)

  const onSuffleCards = () => {
    setContainer(generateInitialContainers(generateDraggableCards()))
  }

  const onMainPackClick = () => {
    setContainer((prev) => {
      const { mainContainer, selectedContainer } = prev

      if (!mainContainer.length) {
        return {
          ...prev,
          selectedContainer: [],
          mainContainer: selectedContainer,
        }
      }

      const selectedCard = mainContainer.at(-1)

      if (!selectedCard) {
        return prev
      }

      const updatedMainContainer = mainContainer.slice(0, -1)
      return {
        ...prev,
        selectedContainer: [...selectedContainer, selectedCard],
        mainContainer: updatedMainContainer,
      }
    })
  }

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

  const onDragEnd = (e: DragEndEvent) => {
    if (e.canceled) {
      return
    }

    const { target } = e.operation

    if (target?.id.toString().includes(TopContainerArrayId)) {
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

        const targetLastItem = targetItems[targetItems.length - 1]
        const draggingTargetItem = draggingTarget?.source?.data

        if (movedItem) {
          if (!targetItems.length && movedItem.number === 1) {
            // Card is added if target is empty and the moved card is an Ace
            targetItems.splice(itemIndex, 0, movedItem)
          } else if (
            // Card is added if number is less and suit is the same
            targetLastItem?.number < draggingTargetItem?.number &&
            targetLastItem?.suit === draggingTargetItem?.suit &&
            draggingTargetItem?.number - targetLastItem.number === 1
          ) {
            targetItems.splice(itemIndex, 0, movedItem)
          } else {
            // Card denied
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

    if (target?.id.toString().includes(BottomContainerIdValue)) {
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

        const targetLastItem = targetItems[targetItems.length - 1]
        const draggingTargetItem = draggingTarget?.source?.data

        if (movedItem) {
          if (!targetItems.length) {
            targetItems.splice(itemIndex, 0, movedItem)
          } else if (
            targetLastItem.number > draggingTargetItem?.number &&
            targetLastItem.suit === draggingTargetItem?.suit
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
  }

  const renderContainers = (
    amount: number,
    pos: BoardContainerPosType,
  ): ReactElement[] => {
    const containerIdName =
      pos === BoardContainerPos.Top
        ? TopContainerIdValue
        : BottomContainerIdValue

    const containerName =
      pos === BoardContainerPos.Top
        ? TopContainerArrayId
        : BottomContainerArrayId

    const ContainerElement =
      pos === BoardContainerPos.Top
        ? DroppableAreaTopRight
        : DroppableAreaBottom

    return Array.from({ length: amount }, (_, index) => (
      <ContainerElement
        key={`${containerIdName}-${index + 1}`}
        id={`${containerIdName}-${index + 1}`}
      >
        {containers[`${containerName}${index + 1}`].map(
          ({ id, suit, number, name }) => (
            <Card
              id={id}
              key={suit + number}
              suit={suit}
              number={number}
              name={name}
              containerId={`${containerIdName}-${index + 1}`}
            />
          ),
        )}
      </ContainerElement>
    ))
  }

  return (
    <DragDropProvider
      onDragEnd={onDragEnd}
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
            onClick={onMainPackClick}
          >
            {containers.mainContainer.map(({ id, suit, number, name }) => (
              <Card
                id={id}
                key={suit + number}
                suit={suit}
                number={number}
                name={name}
                containerId={mainContainerIdValue}
                disableRotation
                defaultCardRotation={CardRotation.Back}
              />
            ))}
          </div>
          <DroppableArea id="droppable-area-2">
            {containers.selectedContainer.map(({ id, suit, number, name }) => (
              <Card
                id={id}
                key={suit + number}
                suit={suit}
                number={number}
                name={name}
                containerId={activeContainerIdValue}
                disableRotation
              />
            ))}
          </DroppableArea>
          <div style={{ width: 200, padding: 10 }}>
            <button onClick={onSuffleCards}>SHUFFLE</button>
          </div>
        </div>
        <CardContainerDiv>
          {renderContainers(4, BoardContainerPos.Top)}
        </CardContainerDiv>
      </div>
      <CardContainerDiv>
        {renderContainers(7, BoardContainerPos.Bottom)}
      </CardContainerDiv>
    </DragDropProvider>
  )
}

export default Board

const CardContainerDiv = styled.div`
  display: flex;
  gap: 10px;
`
