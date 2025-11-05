import { type DatedNumber } from './dataTypes'

export function toDrawdown(equity: DatedNumber[]) {
  let peak = equity.length ? equity[0].value : 1
  return equity.map(pt => {
    if (pt.value > peak) peak = pt.value
    const dd = (pt.value - peak) / peak
    return { date: pt.date, value: dd }
  })
}
