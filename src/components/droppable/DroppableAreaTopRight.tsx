import { useDroppable } from "@dnd-kit/react"

interface DroppableAreaTopRightProps {
  id: string
  children: React.ReactNode[]
}

const DroppableAreaTopRight = ({
  id,
  children,
}: DroppableAreaTopRightProps) => {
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

export default DroppableAreaTopRight
