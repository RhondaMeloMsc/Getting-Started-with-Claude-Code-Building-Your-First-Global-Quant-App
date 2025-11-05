import React from 'react'
import { type Metrics } from '../../lib/dataTypes'

export default function MetricsPanel({ metrics }: { metrics: Metrics }) {
  return (
    <div>
      <h2 className="font-medium mb-2">Metrics</h2>
      <div className="overflow-x-auto">
        <table className="text-sm w-full">
          <tbody>
            {Object.entries(metrics).map(([k, v]) => (
              <tr key={k} className="border-b last:border-none">
                <td className="py-1 pr-4 font-medium">{k}</td>
                <td className="py-1">{typeof v === 'number' ? v.toFixed(4) : String(v)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
