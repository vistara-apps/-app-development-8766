import React from 'react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export default function Chart({ data, type = 'line', height = 300 }) {
  const chartConfig = {
    line: (
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis dataKey="month" tick={{ fontSize: 12 }} />
        <YAxis tick={{ fontSize: 12 }} />
        <Tooltip 
          contentStyle={{ 
            backgroundColor: 'white', 
            border: '1px solid #e0e0e0', 
            borderRadius: '8px',
            fontSize: '14px'
          }} 
        />
        <Line 
          type="monotone" 
          dataKey="current" 
          stroke="hsl(210, 80%, 50%)" 
          strokeWidth={2}
          name="Current Rent"
        />
        <Line 
          type="monotone" 
          dataKey="optimal" 
          stroke="hsl(130, 60%, 45%)" 
          strokeWidth={2}
          name="Optimal Rent"
        />
      </LineChart>
    ),
    bar: (
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis dataKey="name" tick={{ fontSize: 12 }} />
        <YAxis tick={{ fontSize: 12 }} />
        <Tooltip 
          contentStyle={{ 
            backgroundColor: 'white', 
            border: '1px solid #e0e0e0', 
            borderRadius: '8px',
            fontSize: '14px'
          }} 
        />
        <Bar dataKey="current" fill="hsl(210, 80%, 50%)" name="Current Rent" />
        <Bar dataKey="optimal" fill="hsl(130, 60%, 45%)" name="Optimal Rent" />
      </BarChart>
    )
  }

  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer>
        {chartConfig[type]}
      </ResponsiveContainer>
    </div>
  )
}