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
  name: string
  number: number
  flipped?: boolean
  isGhost?: boolean
  rotateTo?: CardRotationType
  isOverlay?: boolean
  containerId?: string
  isDraggingMultiple?: boolean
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
  rotateTo = CardRotation.Front,
  isGhost,
  isOverlay = false,
  onPointerDown,
}: CardProps) => {
  const { ref, isDragging } = useDraggable({
    id: `draggable-card-${suit}-${number}`,
    data: {
      sourceContainerId: containerId,
      cardId: `draggable-card-${suit}-${number}`,
      suit: `${suit}`,
      number: `${number}`,
    },
  })

  const hideInSlot = !isOverlay && (isDragging || isGhost)

  return (
    <CardOuter
      ref={ref}
      className="card"
      id={id}
      onPointerDown={() => {
        if (onPointerDown) {
          onPointerDown(isDragging)
        }
      }}
      $hideInSlot={!!hideInSlot}
    >
      <CardInner $rotateCardValue={rotateTo}>
        <CardFront>
          <CardFrontInfo>
            <p>{name}</p>
            <img src={getSuitIcon(suit)} alt={`${suit}-suit-icon`} width={25} />
          </CardFrontInfo>

          <CardFrontInfo $bottom>
            <p>{name}</p>
            <img src={getSuitIcon(suit)} alt={`${suit}-suit-icon`} width={25} />
          </CardFrontInfo>
        </CardFront>
        <CardBack>
          <CardBackStyle />
        </CardBack>
      </CardInner>
    </CardOuter>
  )
}

const CardOuter = styled.div<{ $hideInSlot: boolean }>`
  position: absolute;
  width: 200px;
  height: 300px;
  max-width: 200px;
  max-height: 300px;
  perspective: 1000;
  border-radius: 7px;
  visibility: ${(props) => (props.$hideInSlot ? "hidden" : "visible")};
  box-sizing: border-box;
  user-select: none;
`

const CardInner = styled.div<{ $rotateCardValue: string }>`
  position: relative;
  width: 100%;
  height: 100%;
  cursor: pointer;
  border-radius: 7px;
  border: 2px solid black;
  background-color: white;
  transition: transform 0.6s;
  transform-style: preserve-3d;
  transform: rotateY(${(props) => props.$rotateCardValue});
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

const CardFrontInfo = styled.div<{
  $bottom?: boolean
}>`
  display: flex;
  width: 100%;
  flex-direction: row;
  justify-content: space-between;

  align-self: ${({ $bottom }) => ($bottom ? "end" : "start")};
  transform: ${({ $bottom }) => ($bottom ? "rotateY(0.5turn) rotateX(0.5turn)" : "0deg")};
`

const CardBack = styled.div`
  display: flex;
  position: absolute;
  width: 100%;
  height: 100%;
  border-radius: 7px;
  backface-visibility: hidden;
  transform: rotateY(${CardRotation.Back});
  background-color: white;
  padding: 10px;
  box-sizing: border-box;
`

const CardBackStyle = styled.div`
  width: 100%;
  background-color: white;
  background-image: radial-gradient(circle, #f63b3b 12px, transparent 11px);
  background-size: 22px 22px;
  background-position: 9px 15px;
  border: 2px solid #f63b3b;
`

export default Card
