import { useState } from "react"
import { useDraggable } from "@dnd-kit/react"
import { CardRotation, type CardRotationType } from "../../types/Card"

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
    <div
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
      style={{
        position: "absolute",
        backgroundColor: "white",
        width: 200,
        height: 300,
        border: "1px solid black",
        perspective: 1000,
        visibility: hideInSlot ? "hidden" : "visible",
      }}
    >
      <div
        className="card-inner"
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          transition: "transform 0.6s",
          transformStyle: "preserve-3d",
          transform: `rotateY(${rotateCardValue})`,
        }}
      >
        <div
          className="card-front"
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            backfaceVisibility: "hidden",
            display: "flex",
            alignItems: "start",
          }}
        >
          Front {`${suit} ${name}`}
        </div>
        <div
          className="card-back"
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            backfaceVisibility: "hidden",
            display: "flex",
            alignItems: "end",
            transform: "rotateY(180deg)",
          }}
        >
          Back {`${suit} ${name}`}
        </div>
      </div>
    </div>
  )
}

export default Card
