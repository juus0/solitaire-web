export const CardRotation = {
  Front: "0deg",
  Back: "180deg",
} as const
export type CardRotationType = (typeof CardRotation)[keyof typeof CardRotation]

export const CardSuit = {
  Heart: "heart",
  Diamond: "diamond",
  Club: "club",
  Spade: "spade",
}
export type CardSuitType = (typeof CardSuit)[keyof typeof CardSuit]
