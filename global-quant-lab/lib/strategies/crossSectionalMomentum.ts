export function momentumScore(prices: number[], lookbackDays = 252, skipRecentDays = 21) {
  const n = prices.length
  if (n < lookbackDays + skipRecentDays + 1) return null
  const start = n - lookbackDays - skipRecentDays - 1
  const end = n - skipRecentDays - 1
  const ret = prices[end] / prices[start] - 1
  return ret
}

export function xSectionWeights(priceHistory: Record<string, number[]>, topFrac = 0.1, lookback=252, skip=21) {
  const scores: {id: string, s: number}[] = []
  for (const [id, prices] of Object.entries(priceHistory)) {
    const s = momentumScore(prices, lookback, skip)
    if (s !== null) scores.push({ id, s })
  }
  if (scores.length === 0) return { ids: [], w: [] as number[] }

  scores.sort((a,b)=>b.s - a.s)
  const n = scores.length
  const k = Math.max(1, Math.floor(n * topFrac))
  const top = scores.slice(0, k)
  const bot = scores.slice(-k)
  const ids = [...top.map(t=>t.id), ...bot.map(b=>b.id)]
  const wTop = 1/(2*k)
  const wBot = -1/(2*k)
  const w = [...Array(k).fill(wTop), ...Array(k).fill(wBot)]
  return { ids, w }
}
