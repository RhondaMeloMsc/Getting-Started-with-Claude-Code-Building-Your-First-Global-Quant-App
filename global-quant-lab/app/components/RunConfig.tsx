import React, { useState } from 'react'
import { type RunConfig } from '../../lib/dataTypes'

export default function RunConfig({ disabled, onRun }: { disabled?: boolean, onRun: (cfg: RunConfig)=>void }) {
  const [strategy, setStrategy] = useState<'xmom'|'tsmom'>('tsmom')
  const [maLen, setMaLen] = useState(200)
  const [lookbackD, setLookbackD] = useState(252)
  const [skipRecentD, setSkipRecentD] = useState(21)
  const [targetVol, setTargetVol] = useState(0.10)
  const [tcBps, setTcBps] = useState(2)
  const [rebalance, setRebalance] = useState<'daily'|'weekly'|'monthly'>('monthly')
  const [region, setRegion] = useState<'ALL'|'US'|'EU'|'APAC'>('ALL')

  return (
    <div className={disabled ? 'opacity-50 pointer-events-none' : ''}>
      <h2 className="font-medium mb-2">Run Config</h2>
      <div className="space-y-2 text-sm">
        <div>
          <label className="mr-2">Strategy:</label>
          <select value={strategy} onChange={e=>setStrategy(e.target.value as any)} className="border rounded px-2 py-1">
            <option value="tsmom">Time-Series Momentum</option>
            <option value="xmom">Cross-Sectional Momentum</option>
          </select>
        </div>
        {strategy === 'tsmom' && (
          <div>
            <label className="mr-2">MA Length:</label>
            <input type="number" value={maLen} onChange={e=>setMaLen(Number(e.target.value))} className="border rounded px-2 py-1 w-24"/>
          </div>
        )}
        {strategy === 'xmom' && (
          <div className="space-y-2">
            <div>
              <label className="mr-2">Lookback (days):</label>
              <input type="number" value={lookbackD} onChange={e=>setLookbackD(Number(e.target.value))} className="border rounded px-2 py-1 w-24"/>
            </div>
            <div>
              <label className="mr-2">Skip Recent (days):</label>
              <input type="number" value={skipRecentD} onChange={e=>setSkipRecentD(Number(e.target.value))} className="border rounded px-2 py-1 w-24"/>
            </div>
          </div>
        )}
        <div>
          <label className="mr-2">Target Vol (ann):</label>
          <input type="number" step="0.01" value={targetVol} onChange={e=>setTargetVol(Number(e.target.value))} className="border rounded px-2 py-1 w-24"/>
        </div>
        <div>
          <label className="mr-2">TC (bps/side):</label>
          <input type="number" value={tcBps} onChange={e=>setTcBps(Number(e.target.value))} className="border rounded px-2 py-1 w-24"/>
        </div>
        <div>
          <label className="mr-2">Rebalance:</label>
          <select value={rebalance} onChange={e=>setRebalance(e.target.value as any)} className="border rounded px-2 py-1">
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
          </select>
        </div>
        <div>
          <label className="mr-2">Region:</label>
          <select value={region} onChange={e=>setRegion(e.target.value as any)} className="border rounded px-2 py-1">
            <option value="ALL">All</option>
            <option value="US">US</option>
            <option value="EU">EU</option>
            <option value="APAC">APAC</option>
          </select>
        </div>
        <button
          className="mt-2 px-3 py-1 rounded bg-gray-900 text-white"
          onClick={()=>onRun({ strategy, maLen, lookbackD, skipRecentD, targetVol, tcBps, rebalance, region })}
        >Run</button>
      </div>
    </div>
  )
}
