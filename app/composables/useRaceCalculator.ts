// @ts-ignore
import { calculateRace } from '~/lib/calculateRace.js'

export default function() {
  const calcShort = (p1: number, p2: number) => {
    return calculateRace(0.75, p1, p2)
  }

  const calcLong = (p1: number, p2: number) => {
    return calculateRace(1.0, p1, p2)
  }

  return {
    calcShort,
    calcLong,
  }
}
