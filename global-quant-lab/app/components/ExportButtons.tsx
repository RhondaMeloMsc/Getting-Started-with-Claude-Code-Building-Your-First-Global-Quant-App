import React from 'react'
import { type RunResult } from '../../lib/dataTypes'
import { toCSV } from '../../lib/format'

export default function ExportButtons({ result }: { result: RunResult }) {
  const download = (filename: string, text: string) => {
    const blob = new Blob([text], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="flex gap-2">
      <button className="px-3 py-1 rounded bg-gray-100 border" onClick={()=>download('pnl.csv', toCSV(result.pnlDaily))}>Export PnL CSV</button>
      <button className="px-3 py-1 rounded bg-gray-100 border" onClick={()=>download('positions.csv', toCSV(result.positions))}>Export Positions CSV</button>
      <button className="px-3 py-1 rounded bg-gray-900 text-white" onClick={()=>download('research_note.md', result.researchNote)}>Export Research Note</button>
    </div>
  )
}
