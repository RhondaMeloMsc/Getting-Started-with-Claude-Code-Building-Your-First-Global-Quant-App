export function mean(xs: number[]) {
  if (xs.length === 0) return 0
  return xs.reduce((a,b)=>a+b,0)/xs.length
}

export function stdev(xs: number[]) {
  if (xs.length <= 1) return 0
  const m = mean(xs)
  const v = xs.reduce((s,x)=>s+(x-m)*(x-m),0)/(xs.length-1)
  return Math.sqrt(v)
}

export function annualizeVol(daily: number[]) {
  return stdev(daily)*Math.sqrt(252)
}

export function sharpe(daily: number[]) {
  const m = mean(daily)
  const v = stdev(daily)
  return v === 0 ? 0 : (m / v) * Math.sqrt(252)
}

export function maxDrawdown(equity: number[]) {
  let peak = equity[0] || 1
  let mdd = 0
  for (const v of equity) {
    if (v > peak) peak = v
    const dd = (v - peak) / peak
    if (dd < mdd) mdd = dd
  }
  return mdd
}

export function hitRate(daily: number[]) {
  if (daily.length === 0) return 0
  const pos = daily.filter(x => x > 0).length
  return pos / daily.length
}
