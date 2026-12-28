import { useState } from "react"
import { useDraggable } from "@dnd-kit/react"
import {
  CardRotation,
  CardSuit,
  type CardRotationType,
  type CardSuitType,
} from "../../types/Card"
import styled from "styled-components"

import ClubIconURL from "../../assets/card-suit-icons/club.svg"
import SpadeIconURL from "../../assets/card-suit-icons/spade.svg"
import HeartIconURL from "../../assets/card-suit-icons/heart.svg"
import DiamondIconURL from "../../assets/card-suit-icons/diamond.svg"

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

const getSuitIcon = (suit: string): CardSuitType => {
  switch (suit) {
    case CardSuit.Spade:
      return SpadeIconURL
    case CardSuit.Heart:
      return HeartIconURL
    case CardSuit.Diamond:
      return DiamondIconURL
    case CardSuit.Club:
      return ClubIconURL
    default:
      return ""
  }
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
        <CardFront>
          <div
            style={{
              display: "flex",
              width: "100%",
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <p>{name}</p>
            <img src={getSuitIcon(suit)} alt={`${suit}-suit-icon`} width={25} />
          </div>

          <div
            style={{
              display: "flex",
              alignSelf: "end",
              width: "100%",
              transform: "rotateY(0.5turn) rotateX(0.5turn)",
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <p>{name}</p>
            <img src={getSuitIcon(suit)} alt={`${suit}-suit-icon`} width={25} />
          </div>
        </CardFront>
        <CardBack>
          <div
            style={{
              backgroundColor: "#7dbdff",
              width: "100%",
              height: "100%",
            }}
          />
        </CardBack>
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
  max-width: 200px;
  max-height: 300px;
  border: 2px solid black;
  perspective: 1000;
  border-radius: 7px;
  visibility: ${(props) => (props.hideInSlot ? "hidden" : "visible")};
  box-sizing: border-box;
  user-select: none;
  cursor: pointer;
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
  border-radius: 7px;
  padding: 10px;
  box-sizing: border-box;
  flex-direction: column;
  justify-content: space-between;
  color: black;
  font-weight: bold;
  font-size: 25px;
`

const CardBack = styled.div`
  display: flex;
  position: absolute;
  width: 100%;
  height: 100%;
  border-radius: 7px;
  backface-visibility: hidden;
  transform: rotateY(180deg);
  background-color: white;
  align-items: end;
  padding: 10px;
  box-sizing: border-box;
`
