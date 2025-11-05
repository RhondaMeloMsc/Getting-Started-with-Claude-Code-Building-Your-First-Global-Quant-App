import React, { useCallback } from 'react'
import Papa from 'papaparse'
import { type BarsByInstrument, type Bar } from '../../lib/dataTypes'

export default function UploadPanel({ onData }: { onData: (b: BarsByInstrument) => void }) {
  const handleFiles = useCallback((files: FileList | null) => {
    if (!files || files.length === 0) return
    const byInst: BarsByInstrument = {}
    let filesDone = 0
    Array.from(files).forEach(file => {
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (res) => {
          const rows = res.data as any[]
          rows.forEach(r => {
            const inst = String(r.instrument).trim()
            const bar: Bar = { date: String(r.date), close: Number(r.close), instrument: inst, region: String(r.region || '') }
            if (!byInst[inst]) byInst[inst] = []
            byInst[inst].push(bar)
          })
          filesDone += 1
          if (filesDone === files.length) {
            // sort ascending
            for (const k of Object.keys(byInst)) {
              byInst[k].sort((a,b) => a.date.localeCompare(b.date))
            }
            onData(byInst)
          }
        }
      })
    })
  }, [onData])

  return (
    <div>
      <h2 className="font-medium mb-2">Data</h2>
      <input type="file" multiple accept=".csv" onChange={(e)=>handleFiles(e.target.files)} />
      <p className="text-xs text-gray-500 mt-2">
        CSV schema in <code>DATA_SCHEMA.txt</code>. Or use samples in <code>/public/data</code> via your browser’s file picker.
      </p>
    </div>
  )
}
