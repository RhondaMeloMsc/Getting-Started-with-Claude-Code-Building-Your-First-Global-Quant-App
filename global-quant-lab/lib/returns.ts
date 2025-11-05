import { type BarsByInstrument } from './dataTypes'

export function toDailyReturns(barsByInstrument: BarsByInstrument) {
  const retByInstrument: Record<string, {date: string; r: number}[]> = {}
  for (const [id, series] of Object.entries(barsByInstrument)) {
    const out: {date: string; r: number}[] = []
    for (let i = 1; i < series.length; i++) {
      const prev = series[i-1].close
      const r = prev === 0 ? 0 : (series[i].close - prev) / prev
      out.push({ date: series[i].date, r })
    }
    retByInstrument[id] = out
  }
  return retByInstrument
}

export function alignMatrix(retByInstrument: Record<string, {date: string; r: number}[]>) {
  // returns matrix [t][i], along with dates and instrument order
  const instruments = Object.keys(retByInstrument)
  const dateSet = new Set<string>()
  instruments.forEach(id => retByInstrument[id].forEach(p => dateSet.add(p.date)))
  const dates = Array.from(dateSet).sort()
  const matrix = dates.map(d => instruments.map(id => {
    const pt = retByInstrument[id].find(x => x.date === d)
    return pt ? pt.r : 0
  }))
  return { dates, instruments, matrix }
}
