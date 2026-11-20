import { useState } from "react"
import { useDraggable } from "@dnd-kit/react"

export interface CardProps {
  id: string
  suit: string
  number: number
  name: string
  containerId: string
}

const Card = ({ id, suit, number, name, containerId }: CardProps) => {
  const [rotateCardValue, changeRotationValue] = useState("0deg")
  const { ref } = useDraggable({
    id: `draggable-card-${suit}-${number}`,
    data: {
      sourceContainerId: containerId,
      cardId: `draggable-card-${suit}-${number}`,
      suit: `${suit}`,
      number: `${number}`,
    },
  })

  const handleRotation = () => {
    if (rotateCardValue === "180deg") {
      changeRotationValue("0deg")
    } else {
      changeRotationValue("180deg")
    }
  }

  return (
    <div
      ref={ref}
      className="card"
      id={id}
      onClick={handleRotation}
      style={{
        position: "absolute",
        backgroundColor: "white",
        width: 200,
        height: 300,
        border: "1px solid black",
        perspective: 1000,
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
