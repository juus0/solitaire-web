import { Children, isValidElement } from "react"
import { useDroppable } from "@dnd-kit/react"
import styled from "styled-components"

interface DroppableAreaProps {
  id: string
  children: React.ReactNode
  amount?: number
  onClick?: () => void
}

// interface DroppableAreaBottomProps {
//   id: string
//   children: React.ReactNode[] | React.ReactElement[]
// }

// interface DroppableAreaTopRightProps {
//   id: string
//   amount: number
//   children: React.ReactNode[]
// }

const DroppableAreaMain = ({ id, children, onClick }: DroppableAreaProps) => {
  const { ref } = useDroppable({ id })

  return (
    <DroppableAreaContainer ref={ref} onClick={onClick}>
      {children}
    </DroppableAreaContainer>
  )
}

const DroppableAreaBottom = ({ id, children }: DroppableAreaProps) => {
  const { ref } = useDroppable({ id })

  return (
    <DroppableAreaContainer ref={ref}>
      {Children.map(children, (child, index) => {
        if (!isValidElement(child)) {
          return child
        }

        return (
          <div key={child.key} style={{ marginTop: `${index * 30}px` }}>
            {child}
          </div>
        )
      })}
    </DroppableAreaContainer>
  )
}

const DroppableAreaTopRight = ({ id, children }: DroppableAreaProps) => {
  const { ref } = useDroppable({ id })

  return <DroppableAreaContainer ref={ref}>{children}</DroppableAreaContainer>
}

const DroppableAreaContainer = styled.div`
  width: 200px;
  min-width: 200px;
  height: 300px;
  padding: 10px;
  border: 1px solid blue;
  margin-top: 20px;
`

export { DroppableAreaMain, DroppableAreaBottom, DroppableAreaTopRight }
