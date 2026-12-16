import { Children, isValidElement } from "react"
import { useDroppable } from "@dnd-kit/react"

interface DroppableAreaBottomProps {
  id: string
  children: React.ReactNode[] | React.ReactElement[]
}

const DroppableAreaBottom = ({ id, children }: DroppableAreaBottomProps) => {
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
      {Children.map(children, (child, index) => {
        if (!isValidElement(child)) {
          return child
        }

        return (
          <div key={child.key} style={{ marginTop: `${index * 10}px` }}>
            {child}
          </div>
        )
      })}
    </div>
  )
}

export default DroppableAreaBottom
