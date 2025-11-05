import { toDrawdown } from '../lib/drawdown'

test('toDrawdown computes peak-to-trough correctly', () => {
  const eq = [
    { date: 'd1', value: 1 },
    { date: 'd2', value: 1.1 },
    { date: 'd3', value: 1.0 }
  ]
  const dd = toDrawdown(eq)
  expect(dd[2].value).toBeCloseTo((1.0 - 1.1)/1.1, 6)
})
