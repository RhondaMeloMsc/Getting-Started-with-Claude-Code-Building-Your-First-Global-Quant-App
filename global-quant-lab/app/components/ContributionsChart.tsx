import React from 'react'
import { BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { type Contribution } from '../../lib/dataTypes'

export default function ContributionsChart({ contributions }: { contributions: Contribution[] }) {
  return (
    <div>
      <h2 className="font-medium mb-2">Contributions</h2>
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={contributions}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="instrumentId" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="contribution" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
