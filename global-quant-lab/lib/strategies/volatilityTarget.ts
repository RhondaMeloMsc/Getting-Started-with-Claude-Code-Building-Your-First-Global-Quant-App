export function scaleToTargetVol(weights: number[], returnsMatrix: number[][], targetAnnVol=0.10) {
  const L = Math.min(60, returnsMatrix.length)
  if (L < 20) return weights
  const recent = returnsMatrix.slice(-L)
  const portDaily: number[] = recent.map(row => row.reduce((sum, r, i) => sum + r * weights[i], 0))
  const mean = portDaily.reduce((a,b)=>a+b,0)/portDaily.length
  const varD = portDaily.reduce((s,x)=>s+(x-mean)*(x-mean),0)/Math.max(1, portDaily.length-1)
  const annVol = Math.sqrt(varD) * Math.sqrt(252)
  if (annVol === 0) return weights
  const scale = targetAnnVol / annVol
  const capped = Math.min(scale, 3)
  return weights.map(w => w * capped)
}
