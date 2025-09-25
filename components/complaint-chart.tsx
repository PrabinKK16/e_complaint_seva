"use client"

import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts"

const pieData = [
  { name: "Pending", value: 342, color: "#f97316" },
  { name: "Ongoing", value: 156, color: "#3b82f6" },
  { name: "Completed", value: 749, color: "#22c55e" },
]

const barData = [
  { category: "Roads", count: 245 },
  { category: "Sanitation", count: 189 },
  { category: "Water", count: 156 },
  { category: "Electricity", count: 134 },
  { category: "Streetlights", count: 98 },
  { category: "Others", count: 425 },
]

const lineData = [
  { month: "Jan", complaints: 65 },
  { month: "Feb", complaints: 78 },
  { month: "Mar", complaints: 92 },
  { month: "Apr", complaints: 108 },
  { month: "May", complaints: 134 },
  { month: "Jun", complaints: 156 },
  { month: "Jul", complaints: 142 },
]

interface ComplaintChartProps {
  type: "pie" | "bar" | "line"
}

export function ComplaintChart({ type }: ComplaintChartProps) {
  if (type === "pie") {
    return (
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value">
            {pieData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    )
  }

  if (type === "bar") {
    return (
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={barData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="category" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={lineData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Line
          type="monotone"
          dataKey="complaints"
          stroke="hsl(var(--primary))"
          strokeWidth={3}
          dot={{ fill: "hsl(var(--primary))", strokeWidth: 2, r: 4 }}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
