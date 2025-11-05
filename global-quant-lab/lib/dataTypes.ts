export type Bar = {
  date: string; // YYYY-MM-DD
  instrument: string;
  region: string;
  close: number;
}

export type BarsByInstrument = Record<string, Bar[]>

export type DatedNumber = { date: string; value: number }

export type Position = { date: string; instrumentId: string; weight: number }
export type Trade = { date: string; instrumentId: string; targetWeight: number; executedWeight: number; tcCost: number }

export type Metrics = {
  CAGR: number
  AnnVol: number
  Sharpe: number
  MaxDrawdown: number
  HitRate: number
  Turnover: number
}

export type Contribution = { instrumentId: string; contribution: number }

export type RunConfig = {
  strategy: 'xmom' | 'tsmom'
  maLen: number
  lookbackD: number
  skipRecentD: number
  targetVol: number // ann
  tcBps: number
  rebalance: 'daily' | 'weekly' | 'monthly'
  region: 'ALL' | 'US' | 'EU' | 'APAC'
}

export type RunResult = {
  equityCurve: DatedNumber[]
  drawdown: DatedNumber[]
  contributions: Contribution[]
  metrics: Metrics
  positions: Position[]
  pnlDaily: { date: string; pnl: number }[]
  researchNote: string
}
