import { useState } from "react"
import { useDraggable } from "@dnd-kit/react"
import { CardRotation, type CardRotationType } from "../../types/Card"
import styled from "styled-components"

export interface CardProps {
  id: string
  suit: string
  number: number
  name: string
  containerId?: string
  disableRotation?: boolean
  isDraggingMultiple?: boolean
  defaultCardRotation?: CardRotationType
  isGhost?: boolean
  isOverlay?: boolean
  onPointerDown?: (isDragging: boolean) => void
}

const Card = ({
  id,
  suit,
  number,
  name,
  containerId = "",
  disableRotation = true,
  defaultCardRotation = CardRotation.Front,
  isGhost,
  isOverlay = false,
  onPointerDown,
}: CardProps) => {
  const [rotateCardValue, changeRotationValue] = useState(defaultCardRotation)
  const { ref, isDragging } = useDraggable({
    id: `draggable-card-${suit}-${number}`,
    data: {
      sourceContainerId: containerId,
      cardId: `draggable-card-${suit}-${number}`,
      suit: `${suit}`,
      number: `${number}`,
    },
  })

  const handleRotation = () => {
    if (disableRotation) {
      return
    }

    if (rotateCardValue === CardRotation.Back) {
      changeRotationValue(CardRotation.Front)
    } else {
      changeRotationValue(CardRotation.Back)
    }
  }

  const hideInSlot = !isOverlay && (isDragging || isGhost)

  return (
    <CardOuter
      ref={ref}
      className="card"
      id={id}
      onClick={() => {
        if (!isDragging) {
          handleRotation()
        }
      }}
      onPointerDown={() => {
        if (onPointerDown) {
          onPointerDown(isDragging)
        }
      }}
      hideInSlot={!!hideInSlot}
    >
      <CardInner rotateCardValue={rotateCardValue}>
        <CardFront>{`${suit} ${name}`}</CardFront>
        <CardBack>{`${suit} ${name}`}</CardBack>
      </CardInner>
    </CardOuter>
  )
}

export default Card

const CardOuter = styled.div<{ hideInSlot: boolean }>`
  position: absolute;
  background-color: white;
  width: 200px;
  height: 300px;
  border: 1px solid black;
  perspective: 1000;
  visibility: ${(props) => (props.hideInSlot ? "hidden" : "visible")};
`

const CardInner = styled.div<{ rotateCardValue: string }>`
  position: relative;
  width: 100%;
  height: 100%;
  transition: transform 0.6s;
  transform-style: preserve-3d;
  transform: rotateY(${(props) => props.rotateCardValue});
`

const CardFront = styled.div`
  display: flex;
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
  align-items: start;
`

const CardBack = styled.div`
  display: flex;
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
  align-items: end;
  transform: rotateY(180deg);
`
