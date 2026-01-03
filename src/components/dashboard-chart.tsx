"use client"

import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis } from "recharts"

const data = [
    {
        average: 400,
        today: 240,
    },
    {
        average: 300,
        today: 139,
    },
    {
        average: 200,
        today: 980,
    },
    {
        average: 278,
        today: 390,
    },
    {
        average: 189,
        today: 480,
    },
    {
        average: 239,
        today: 380,
    },
    {
        average: 349,
        today: 430,
    },
]

export function DashboardChart() {
    return (
        <ResponsiveContainer width="100%" height={350}>
            <LineChart data={data}>
                <XAxis
                    dataKey="name"
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                />
                <Tooltip
                    contentStyle={{ backgroundColor: "#0a2540", color: "#fff", border: "none", borderRadius: "8px" }}
                    itemStyle={{ color: "#fff" }}
                    labelStyle={{ display: "none" }}
                />
                <Line
                    type="monotone"
                    dataKey="average"
                    stroke="#e2e8f0"
                    strokeWidth={2}
                    dot={false}
                    strokeDasharray="5 5"
                />
                <Line
                    type="monotone"
                    dataKey="today"
                    stroke="#635bff"
                    strokeWidth={2}
                    activeDot={{
                        r: 6,
                        style: { fill: "#635bff", opacity: 0.8 },
                    }}
                    dot={false}
                />
            </LineChart>
        </ResponsiveContainer>
    )
}
