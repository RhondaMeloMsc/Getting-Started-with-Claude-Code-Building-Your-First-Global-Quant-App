import { type BarsByInstrument, type RunConfig, type RunResult, type DatedNumber, type Position, type Metrics, type Contribution } from './dataTypes'
import { toDailyReturns, alignMatrix } from './returns'
import { annualizeVol, sharpe, maxDrawdown, hitRate, mean } from './stats'
import { toDrawdown } from './drawdown'
import { turnover, tcCost } from './transactions'
import { xSectionWeights } from './strategies/crossSectionalMomentum'
import { tsWeights } from './strategies/timeSeriesMomentum'
import { scaleToTargetVol } from './strategies/volatilityTarget'

function rebalanceDates(dates: string[], freq: 'daily'|'weekly'|'monthly') {
  if (freq === 'daily') return dates
  if (freq === 'weekly') {
    // pick Friday (or last business day of week); heuristic: every 5th day
    return dates.filter((_, i) => i % 5 === 4)
  }
  // monthly: pick last date of each month
  let lastMonth = ''
  const outs: string[] = []
  for (let i=0;i<dates.length;i++) {
    const d = dates[i]
    const m = d.slice(0,7)
    const next = dates[i+1]
    const nextM = next ? next.slice(0,7) : null
    if (m !== lastMonth && nextM && nextM !== m) {
      // ensure month rollover later; choose d when next month changes
    }
    if (!nextM || nextM !== m) outs.push(d)
    lastMonth = m
  }
  return outs
}

export function runBacktest(bars: BarsByInstrument, cfg: RunConfig): RunResult {
  // region filter
  const filtered: BarsByInstrument = {}
  for (const [id, series] of Object.entries(bars)) {
    if (cfg.region === 'ALL' || series[0]?.region === cfg.region) filtered[id] = series
  }

  const rets = toDailyReturns(filtered)
  const { dates, instruments, matrix } = alignMatrix(rets)
  const rebals = new Set(rebalanceDates(dates, cfg.rebalance))

  // build priceHistory for strategies
  const priceHist: Record<string, number[]> = {}
  for (const [id, series] of Object.entries(filtered)) {
    priceHist[id] = series.map(s => s.close)
  }

  // simulate
  const positions: Position[] = []
  const pnlDaily: {date: string; pnl: number}[] = []
  let prevW = instruments.map(()=>0)

  for (let t=0;t<dates.length;t++) {
    const d = dates[t]
    let w = prevW

    if (rebals.has(d)) {
      // strategy weights
      if (cfg.strategy === 'tsmom') {
        const { ids, w: baseW } = tsWeights(priceHist, cfg.maLen)
        // map to instrument order
        w = instruments.map(sym => {
          const idx = ids.indexOf(sym)
          return idx >= 0 ? baseW[idx] : 0
        })
      } else {
        const { ids, w: baseW } = xSectionWeights(priceHist, 0.1, cfg.lookbackD, cfg.skipRecentD)
        w = instruments.map(sym => {
          const idx = ids.indexOf(sym)
          return idx >= 0 ? baseW[idx] : 0
        })
      }

      // vol target using recent returns
      const scaled = scaleToTargetVol(w, matrix.slice(0, t+1).map(row => row))
      w = scaled
    }

    // daily pnl = sum_i weight_i * r_i
    const dayRet = matrix[t]?.reduce((s, r, i) => s + (w[i] * r), 0) ?? 0

    // apply TC when weights change
    const turn = turnover(prevW, w)
    const tc = tcCost(turn, cfg.tcBps)
    const dayPnl = dayRet + tc

    pnlDaily.push({ date: d, pnl: dayPnl })
    instruments.forEach((inst, i) => {
      positions.push({ date: d, instrumentId: inst, weight: w[i] })
    })
    prevW = w
  }

  // equity curve
  let eq = 1
  const equityCurve: DatedNumber[] = pnlDaily.map(pt => {
    eq *= (1 + pt.pnl)
    return { date: pt.date, value: eq }
  })
  const drawdown = toDrawdown(equityCurve)

  // contributions (sum of weighted returns per instrument)
  const contrib: Record<string, number> = {}
  for (let t=0;t<dates.length;t++) {
    instruments.forEach((inst, i) => {
      const w = positions.find(p => p.date === dates[t] && p.instrumentId === inst)?.weight ?? 0
      const r = matrix[t][i]
      contrib[inst] = (contrib[inst] || 0) + w * r
    })
  }
  const contributions: Contribution[] = Object.entries(contrib).map(([k,v])=>({ instrumentId: k, contribution: v }))

  // metrics
  const daily = pnlDaily.map(p => p.pnl)
  const metrics: Metrics = {
    CAGR: (eq**(252/Math.max(1, daily.length))) - 1,
    AnnVol: annualizeVol(daily),
    Sharpe: sharpe(daily),
    MaxDrawdown: maxDrawdown(equityCurve.map(e => e.value)),
    HitRate: hitRate(daily),
    Turnover: mean(
      dates.map((d, t)=>{
        if (t===0) return 0
        const prev = positions.filter(p=>p.date===dates[t-1]).map(p=>p.weight)
        const curr = positions.filter(p=>p.date===dates[t]).map(p=>p.weight)
        // align by instrument order
        const prevW = instruments.map((sym,i)=>prev[i] ?? 0)
        const currW = instruments.map((sym,i)=>curr[i] ?? 0)
        return prevW.reduce((s,x,i)=>s+Math.abs(currW[i]-x),0)
      })
    )
  }

  const researchNote = `# Research Note — Global Quant Strategy Lab
Run Date: ${new Date().toISOString().slice(0,10)}
Universe: ${instruments.join(', ')}
Strategy: ${cfg.strategy === 'tsmom' ? 'Time-Series Momentum' : 'Cross-Sectional Momentum'}
Params: ${JSON.stringify(cfg)}
Costs: ${cfg.tcBps} bps/side
Vol Target: ${cfg.targetVol}

Summary:
- This backtest uses close-to-close returns with a simple transaction cost model.
- Volatility targeting is applied with a short lookback window for realized risk alignment.
- Results are illustrative and sensitive to universe selection and rebalance frequency.

Key Metrics:
- CAGR: ${metrics.CAGR.toFixed(4)}
- Ann Vol: ${metrics.AnnVol.toFixed(4)}
- Sharpe: ${metrics.Sharpe.toFixed(4)}
- Max Drawdown: ${metrics.MaxDrawdown.toFixed(4)}
- Hit Rate: ${metrics.HitRate.toFixed(4)}
- Turnover: ${metrics.Turnover.toFixed(4)}

Next Steps:
- Consider region equal-risk weighting and turnover caps.
- Try monthly vs weekly rebalance; compare costs impact.
- Expand universe and test robustness.
`

  return {
    equityCurve,
    drawdown,
    contributions,
    metrics,
    positions,
    pnlDaily,
    researchNote
  }
}
