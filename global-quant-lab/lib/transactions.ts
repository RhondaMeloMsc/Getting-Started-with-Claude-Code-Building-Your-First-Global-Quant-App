export function turnover(prevW: number[], nextW: number[]) {
  if (prevW.length === 0) return 0
  let t = 0
  for (let i = 0; i < prevW.length; i++) {
    t += Math.abs(nextW[i] - prevW[i])
  }
  return t
}

export function tcCost(turnover: number, bpsPerSide: number) {
  // cost proportional to turnover (round-trip approx)
  return (turnover * (bpsPerSide/10000)) * -1
}
