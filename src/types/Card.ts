export const CardRotation = {
  Front: "0deg",
  Back: "180deg",
} as const
export type CardRotationType = (typeof CardRotation)[keyof typeof CardRotation]
