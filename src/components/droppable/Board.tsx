import { useState, type ReactElement } from "react"
import type { DragEndEvent, Draggable } from "@dnd-kit/dom"
import { DragDropProvider, DragOverlay } from "@dnd-kit/react"
import { generateDraggableCards } from "../../utils/generateCards"
import Card, { type CardProps } from "../draggable/Card"
import {
  DroppableAreaMain,
  DroppableAreaBottom,
  DroppableAreaTopRight,
} from "./DroppableArea"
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
    tempCards[tempCards.length - 1].flipped = true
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

  const [draggedCardIds, setDraggedCardIds] = useState<CardProps[]>([])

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

  const detectMultipleCards = (id: string, containerName: string) => {
    const tempContainer = containers[containerName]

    const cardIndex = tempContainer.findIndex((c) => c.id === id)
    const cardIds = tempContainer.slice(cardIndex)

    setDraggedCardIds(cardIds)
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

  const checkDraggedCardsOrder = (
    draggedCards: CardProps[],
    targetCard?: CardProps,
  ): boolean => {
    let previousCard: CardProps
    return draggedCards.every((card) => {
      if (previousCard) {
        if (
          previousCard.number - card.number === 1 &&
          card.suit !== previousCard.suit
        ) {
          previousCard = card
          return true
        } else {
          return false
        }
      } else {
        if (targetCard) {
          if (
            targetCard?.number - card.number === 1 &&
            targetCard.suit !== card.suit
          ) {
            previousCard = card
            return true
          }
        }
        return false
      }
    })
  }

  const flippedCard = (items: CardProps[]): CardProps[] =>
    items.map((item, index) =>
      items.length - 1 === index ? { ...item, flipped: true } : item,
    )

  const onDragEnd = (e: DragEndEvent) => {
    if (e.canceled) {
      return
    }

    const { target } = e.operation

    // Handle change in top containers
    if (target?.id.toString().includes(TopContainerIdValue)) {
      const sourceContainerId = transformContainerId(
        draggingTarget?.container || "",
      )
      const targetContainerId = transformContainerId(target?.id.toString())

      setContainer((prev) => {
        let sourceItems = prev[sourceContainerId]
        const targetItems = [...prev[targetContainerId]]
        const movedItem = prev[sourceContainerId]?.find(
          ({ id }) => id === draggingTarget?.source?.data.cardId,
        )

        const targetLastItem = targetItems[targetItems.length - 1]
        const draggingTargetItem = draggingTarget?.source?.data

        if (movedItem) {
          if (!targetItems.length && movedItem.number === 1) {
            // Card is added if target is empty and the moved card is an Ace
            draggedCardIds.forEach((item) => {
              targetItems.push(item)
              sourceItems = sourceItems.filter(({ id }) => id !== item.id)
            })
          } else if (
            targetLastItem?.number < draggingTargetItem?.number &&
            targetLastItem?.suit === draggingTargetItem?.suit &&
            draggingTargetItem?.number - targetLastItem.number === 1
          ) {
            // Card is added if number is less and suit is the same
            draggedCardIds.forEach((item) => {
              targetItems.push(item)
              sourceItems = sourceItems.filter(({ id }) => id !== item.id)
            })
          } else {
            // Card denied
            return prev
          }
        }

        sourceItems = flippedCard(sourceItems)
        const flippedTargetItems = flippedCard(targetItems)

        return {
          ...prev,
          [sourceContainerId]: sourceItems,
          [targetContainerId]: flippedTargetItems,
        }
      })
    }

    // Handle change in bottom containers
    if (target?.id.toString().includes(BottomContainerIdValue)) {
      const sourceContainerId = transformContainerId(
        draggingTarget?.container || "",
      )
      const targetContainerId = transformContainerId(target?.id.toString())

      setContainer((prev) => {
        let sourceItems = prev[sourceContainerId]
        const targetItems = [...prev[targetContainerId]]
        const movedItem = prev[sourceContainerId]?.find(
          ({ id }) => id === draggingTarget?.source?.data.cardId,
        )

        const targetLastItem = targetItems[targetItems.length - 1]
        const draggingTargetItem = draggingTarget?.source?.data

        if (movedItem) {
          if (!targetItems.length && draggedCardIds[0]?.number === 13) {
            /**
             * Card is added if target container is empty and the moved card's suit is ace
             */
            draggedCardIds.forEach((item) => {
              targetItems.push(item)
              sourceItems = sourceItems.filter(({ id }) => id !== item.id)
            })
          } else if (
            targetLastItem?.number > draggingTargetItem?.number &&
            targetLastItem?.suit !== draggingTargetItem?.suit &&
            checkDraggedCardsOrder(draggedCardIds, targetLastItem)
          ) {
            /**
             * Card is added if all conditions below are met:
             * - Dragged card number is lesser than target card
             * - Dragged card's suit is not the same as target card's
             * - If dragging multiple cards, other card are in the correct order
             */
            draggedCardIds.forEach((item) => {
              targetItems.push(item)
              sourceItems = sourceItems.filter(({ id }) => id !== item.id)
            })
          } else {
            /**
             * Dragging cancelled. Card moves back to original position.
             */
            return prev
          }
        }

        sourceItems = flippedCard(sourceItems)
        const flippedTargetItems = flippedCard(targetItems)

        return {
          ...prev,
          [sourceContainerId]: sourceItems,
          [targetContainerId]: flippedTargetItems,
        }
      })
    }

    setDraggedCardIds([])
  }

  const checkIsGhost = (id: string) =>
    draggedCardIds.findIndex((c) => c.id === id) !== -1

  const renderContainers = (
    amount: number,
    pos: BoardContainerPosType,
  ): ReactElement[] => {
    const containerIdValue =
      pos === BoardContainerPos.Top
        ? TopContainerIdValue
        : BottomContainerIdValue

    const containerPosId =
      pos === BoardContainerPos.Top
        ? TopContainerArrayId
        : BottomContainerArrayId

    const ContainerElement =
      pos === BoardContainerPos.Top
        ? DroppableAreaTopRight
        : DroppableAreaBottom

    return Array.from({ length: amount }, (_, index) => {
      const containerName = `${containerPosId}${index + 1}`
      const containerId = `${containerIdValue}-${index + 1}`

      return (
        <ContainerElement
          key={containerId}
          id={containerId}
          amount={containers[containerName].length}
        >
          {containers[containerName].map(
            ({ id, suit, number, name, flipped }) => {
              return (
                <Card
                  id={id}
                  key={suit + number}
                  suit={suit}
                  number={number}
                  name={name}
                  containerId={containerId}
                  isGhost={checkIsGhost(id)}
                  rotateTo={flipped ? CardRotation.Front : CardRotation.Back}
                />
              )
            },
          )}
        </ContainerElement>
      )
    })
  }

  const makeContainerName = (name: string): string => {
    return name
      .split("-")
      .map((w, index) =>
        index === 0 ? w : w.at(0)?.toUpperCase() + w.slice(1),
      )
      .join("")
  }

  return (
    <DragDropProvider
      onDragEnd={onDragEnd}
      onDragStart={({ operation }) => {
        const { source } = operation

        const containerName = makeContainerName(source?.data.sourceContainerId)
        detectMultipleCards(source?.data.cardId, containerName)

        setDraggingTarget({
          source,
          container: source?.data.sourceContainerId,
        })
      }}
    >
      <ParentCardContainerDiv $justify="center" $gap={10}>
        <ParentCardContainerDiv $gap={10}>
          <NonDroppableAreaContainer onClick={onMainPackClick}>
            {containers.mainContainer.map(({ id, suit, number, name }) => (
              <Card
                id={id}
                key={suit + number}
                suit={suit}
                number={number}
                name={name}
                containerId={mainContainerIdValue}
                rotateTo={CardRotation.Back}
              />
            ))}
          </NonDroppableAreaContainer>
          <DroppableAreaMain id="droppable-area-2">
            {containers.selectedContainer.map(({ id, suit, number, name }) => (
              <Card
                id={id}
                key={suit + number}
                suit={suit}
                number={number}
                name={name}
                containerId={activeContainerIdValue}
                isGhost={checkIsGhost(id)}
              />
            ))}
          </DroppableAreaMain>
          <div style={{ width: 200 }}>
            <button onClick={onSuffleCards}>SHUFFLE</button>
          </div>
        </ParentCardContainerDiv>
        <CardContainerDiv>
          {renderContainers(4, BoardContainerPos.Top)}
        </CardContainerDiv>
      </ParentCardContainerDiv>
      <ParentCardContainerDiv $justify="center">
        <CardContainerDiv>
          {renderContainers(7, BoardContainerPos.Bottom)}
        </CardContainerDiv>
      </ParentCardContainerDiv>
      <DragOverlay dropAnimation={null}>
        {() => {
          return (
            <OverlayContainer>
              {draggedCardIds.map(({ id, suit, number, name }, index) => (
                <OverlayCardContainer key={index}>
                  <Card
                    id={id}
                    key={suit + number}
                    suit={suit}
                    number={number}
                    name={name}
                    isOverlay={true}
                  />
                </OverlayCardContainer>
              ))}
            </OverlayContainer>
          )
        }}
      </DragOverlay>
    </DragDropProvider>
  )
}

const ParentCardContainerDiv = styled.div<{ $gap?: number; $justify?: string }>`
  display: flex;
  justify-content: ${({ $justify }) => $justify ?? "inherit"};
  gap: ${({ $gap }) => $gap ?? 0}px;
`

const CardContainerDiv = styled.div`
  display: flex;
  gap: 10px;
`

const OverlayContainer = styled.div`
  display: flex;
  flex-direction: column;
`

const OverlayCardContainer = styled.div`
  margin-top: 30px;
`
const NonDroppableAreaContainer = styled.div`
  display: flex;
  width: 200px;
  min-width: 200px;
  height: 300px;
  border-radius: 7px;
  border: 1px solid grey;
  border-style: dashed;
  margin-top: 20px;
`

export default Board
