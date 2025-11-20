"use client";

import { useState } from "react";

interface HeatmapData {
    day: string;
    hour: number;
    value: number;
}

// Generate mock heatmap data
const generateHeatmapData = (): HeatmapData[] => {
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const data: HeatmapData[] = [];

    days.forEach((day) => {
        for (let hour = 9; hour <= 21; hour++) {
            // Simulate higher activity during lunch (12-14) and dinner (18-20)
            let value = Math.random() * 30;
            if (hour >= 12 && hour <= 14) value += Math.random() * 40;
            if (hour >= 18 && hour <= 20) value += Math.random() * 50;

            data.push({
                day,
                hour,
                value: Math.round(value),
            });
        }
    });

    return data;
};

export function BranchHeatmap() {
    const [hoveredCell, setHoveredCell] = useState<HeatmapData | null>(null);
    const data = generateHeatmapData();
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const hours = Array.from({ length: 13 }, (_, i) => i + 9); // 9 AM to 9 PM

    const getColor = (value: number) => {
        if (value < 20) return "bg-primary/10";
        if (value < 40) return "bg-primary/30";
        if (value < 60) return "bg-primary/50";
        if (value < 80) return "bg-primary/70";
        return "bg-primary/90";
    };

    return (
        <div className="relative">
            <div className="mb-4">
                <h3 className="text-lg font-semibold">Branch Activity Heatmap</h3>
                <p className="text-sm text-muted-foreground">
                    Customer traffic by day and hour
                </p>
            </div>

            <div className="overflow-x-auto">
                <div className="inline-block min-w-full">
                    <div className="flex gap-1">
                        <div className="flex flex-col gap-1 pt-6">
                            {days.map((day) => (
                                <div
                                    key={day}
                                    className="flex h-8 w-12 items-center justify-end pr-2 text-xs font-medium text-muted-foreground"
                                >
                                    {day}
                                </div>
                            ))}
                        </div>

                        <div className="flex-1">
                            <div className="mb-1 flex gap-1">
                                {hours.map((hour) => (
                                    <div
                                        key={hour}
                                        className="flex h-5 flex-1 items-center justify-center text-xs text-muted-foreground"
                                    >
                                        {hour}
                                    </div>
                                ))}
                            </div>

                            <div className="flex flex-col gap-1">
                                {days.map((day) => (
                                    <div key={day} className="flex gap-1">
                                        {hours.map((hour) => {
                                            const cell = data.find(
                                                (d) => d.day === day && d.hour === hour
                                            );
                                            return (
                                                <div
                                                    key={`${day}-${hour}`}
                                                    className={`relative h-8 flex-1 cursor-pointer rounded transition-all hover:scale-110 hover:ring-2 hover:ring-primary ${cell ? getColor(cell.value) : "bg-muted"
                                                        }`}
                                                    onMouseEnter={() => cell && setHoveredCell(cell)}
                                                    onMouseLeave={() => setHoveredCell(null)}
                                                />
                                            );
                                        })}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {hoveredCell && (
                        <div className="absolute z-10 mt-2 rounded-lg border bg-background p-3 shadow-lg">
                            <div className="text-sm">
                                <div className="font-semibold">{hoveredCell.day}</div>
                                <div className="text-muted-foreground">
                                    {hoveredCell.hour}:00 - {hoveredCell.hour + 1}:00
                                </div>
                                <div className="mt-1 font-bold text-primary">
                                    {hoveredCell.value} customers
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                <span>Less</span>
                <div className="flex gap-1">
                    <div className="h-4 w-4 rounded bg-primary/10" />
                    <div className="h-4 w-4 rounded bg-primary/30" />
                    <div className="h-4 w-4 rounded bg-primary/50" />
                    <div className="h-4 w-4 rounded bg-primary/70" />
                    <div className="h-4 w-4 rounded bg-primary/90" />
                </div>
                <span>More</span>
            </div>
        </div>
    );
}
