export function rollingStd(xs: number[], win: number) {
  const out: number[] = []
  for (let i = 0; i < xs.length; i++) {
    const start = Math.max(0, i - win + 1)
    const window = xs.slice(start, i+1)
    const m = window.reduce((a,b)=>a+b,0)/window.length
    const v = window.reduce((s,x)=>s+(x-m)*(x-m),0)/Math.max(1,window.length-1)
    out.push(Math.sqrt(v))
  }
  return out
}
