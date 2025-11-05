import { toDailyReturns, alignMatrix } from '../lib/returns'

test('toDailyReturns produces simple returns', () => {
  const bars = {
    SPY: [
      { date: '2024-01-02', instrument: 'SPY', region: 'US', close: 100 },
      { date: '2024-01-03', instrument: 'SPY', region: 'US', close: 101 }
    ]
  }
  const r = toDailyReturns(bars as any)
  expect(r.SPY[0].r).toBeCloseTo(0.01, 6)
})

test('alignMatrix aligns dates across instruments', () => {
  const rets = {
    A: [{date:'2024-01-02', r: 0.01}],
    B: [{date:'2024-01-03', r: -0.02}]
  }
  const { dates, instruments, matrix } = alignMatrix(rets as any)
  expect(dates.length).toBe(2)
  expect(instruments.length).toBe(2)
  expect(matrix[0].length).toBe(2)
})
