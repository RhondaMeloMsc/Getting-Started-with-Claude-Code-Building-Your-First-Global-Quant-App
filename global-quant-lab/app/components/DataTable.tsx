import React from 'react'
import { type RunResult } from '../../lib/dataTypes'

export default function DataTable({ result }: { result: RunResult }) {
  const rows = result.positions.slice(-50) // show recent window
  return (
    <div>
      <h2 className="font-medium mb-2">Recent Positions (sample)</h2>
      <div className="overflow-x-auto">
        <table className="text-xs w-full">
          <thead>
            <tr className="text-left border-b">
              <th className="py-1 pr-2">Date</th>
              <th className="py-1 pr-2">Instrument</th>
              <th className="py-1 pr-2">Weight</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((p, i) => (
              <tr key={i} className="border-b last:border-none">
                <td className="py-1 pr-2">{p.date}</td>
                <td className="py-1 pr-2">{p.instrumentId}</td>
                <td className="py-1 pr-2">{p.weight.toFixed(4)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
