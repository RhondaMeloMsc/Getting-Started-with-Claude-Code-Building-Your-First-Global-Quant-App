'use client'

import React, { useMemo, useState } from 'react'
import UploadPanel from './components/UploadPanel'
import RunConfig from './components/RunConfig'
import MetricsPanel from './components/MetricsPanel'
import EquityCurve from './components/EquityCurve'
import DrawdownChart from './components/DrawdownChart'
import ContributionsChart from './components/ContributionsChart'
import DataTable from './components/DataTable'
import ExportButtons from './components/ExportButtons'

import { type BarsByInstrument, type RunResult } from '../lib/dataTypes'
import { runBacktest } from '../lib/portfolio'

export default function Home() {
  const [bars, setBars] = useState<BarsByInstrument>({})
  const [result, setResult] = useState<RunResult | null>(null)

  const hasData = useMemo(() => Object.keys(bars).length > 0, [bars])

  return (
    <main className="grid md:grid-cols-4 gap-6">
      <section className="md:col-span-1 card p-4 space-y-4">
        <UploadPanel onData={setBars} />
        <RunConfig
          disabled={!hasData}
          onRun={(config) => {
            const r = runBacktest(bars, config)
            setResult(r)
          }}
        />
      </section>

      <section className="md:col-span-3 grid gap-6">
        <div className="card p-4">
          {!result ? (
            <p className="text-sm text-gray-600">Load data and configure a run to see results.</p>
          ) : (
            <div className="grid gap-4">
              <EquityCurve series={result.equityCurve} />
              <DrawdownChart series={result.drawdown} />
              <ContributionsChart contributions={result.contributions} />
              <MetricsPanel metrics={result.metrics} />
              <ExportButtons result={result} />
              <DataTable result={result} />
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
