"use client";

import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
    { hour: "9AM", visitors: 120 },
    { hour: "10AM", visitors: 180 },
    { hour: "11AM", visitors: 240 },
    { hour: "12PM", visitors: 380 },
    { hour: "1PM", visitors: 420 },
    { hour: "2PM", visitors: 310 },
    { hour: "3PM", visitors: 260 },
    { hour: "4PM", visitors: 190 },
    { hour: "5PM", visitors: 280 },
    { hour: "6PM", visitors: 450 },
    { hour: "7PM", visitors: 520 },
    { hour: "8PM", visitors: 480 },
];

export function TrafficChart() {
    return (
        <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data}>
                <defs>
                    <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                    </linearGradient>
                </defs>
                <XAxis
                    dataKey="hour"
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                />
                <YAxis
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                />
                <Tooltip
                    content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                            return (
                                <div className="rounded-lg border bg-background p-2 shadow-sm">
                                    <div className="grid grid-cols-2 gap-2">
                                        <div className="flex flex-col">
                                            <span className="text-[0.70rem] uppercase text-muted-foreground">
                                                Visitors
                                            </span>
                                            <span className="font-bold text-foreground">
                                                {payload[0].value}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            );
                        }
                        return null;
                    }}
                />
                <Area
                    type="monotone"
                    dataKey="visitors"
                    stroke="hsl(var(--primary))"
                    fillOpacity={1}
                    fill="url(#colorVisitors)"
                />
            </AreaChart>
        </ResponsiveContainer>
    );
}
