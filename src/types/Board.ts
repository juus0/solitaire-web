export const TopContainerIdValue = "card-container"
export const TopContainerArrayId = "cardContainer"

export const BottomContainerIdValue = "bottom-container"
export const BottomContainerArrayId = "bottomContainer"

export const activeContainerIdValue = "selectedContainer"

export const mainContainerIdValue = "main-area"

export const BoardContainerPos = {
  Top: TopContainerIdValue,
  Bottom: BottomContainerIdValue,
}
export type BoardContainerPosType =
  (typeof BoardContainerPos)[keyof typeof BoardContainerPos]
