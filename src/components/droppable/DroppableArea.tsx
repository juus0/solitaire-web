import { useDroppable } from "@dnd-kit/react"

interface DroppableAreaProps {
  id: string
  children: React.ReactNode
}

const DroppableArea = ({ id, children }: DroppableAreaProps) => {
  const { ref } = useDroppable({ id })

  return (
    <div
      ref={ref}
      style={{
        minWidth: 200,
        width: 200,
        height: 300,
        padding: 10,
        border: "1px solid blue",
        marginTop: 20,
      }}
    >
      {children}
    </div>
  )
}

export default DroppableArea
