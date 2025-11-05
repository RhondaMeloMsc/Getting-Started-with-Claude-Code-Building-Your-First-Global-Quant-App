export function toCSV(rows: any[]) {
  if (!rows || rows.length === 0) return ''
  const headers = Object.keys(rows[0])
  const body = rows.map(r => headers.map(h => r[h]).join(',')).join('\n')
  return headers.join(',') + '\n' + body + '\n'
}
