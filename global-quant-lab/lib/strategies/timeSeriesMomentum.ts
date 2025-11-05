export function isUpTrend(prices: number[], maLen = 200) {
  if (prices.length < maLen) return false
  const ma = prices.slice(-maLen).reduce((a,b)=>a+b,0)/maLen
  return prices[prices.length - 1] > ma
}

export function tsWeights(priceHistory: Record<string, number[]>, maLen = 200) {
  const ids = Object.keys(priceHistory)
  const signals = ids.map(id => isUpTrend(priceHistory[id], maLen) ? 1 : -1)
  // equal-weight
  const w = signals.map(s => s / ids.length)
  return { ids, w }
}
