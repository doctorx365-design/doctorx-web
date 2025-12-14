"use client"

import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { motion } from "framer-motion"

const data = [
    { step: "Research", value: 10, unitCost: 100 },
    { step: "Prototype", value: 25, unitCost: 80 },
    { step: "Develop", value: 45, unitCost: 60 },
    { step: "Deploy", value: 80, unitCost: 40 },
    { step: "Scale", value: 140, unitCost: 20 },
    { step: "Optimize", value: 250, unitCost: 10 },
    { step: "Innovate", value: 450, unitCost: 5 }, // Scissors Effect: Value up, Cost down
]

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="rounded-lg bg-background/80 p-4 shadow-xl backdrop-blur-md border border-border">
                <p className="font-semibold text-primary">{label}</p>
                <div className="flex flex-col gap-1 mt-1">
                    <p className="text-sm text-foreground flex justify-between gap-4">
                        <span className="text-secondary">Velocity:</span>
                        <span className="font-bold">{payload[0].value}</span>
                    </p>
                    <p className="text-sm text-foreground flex justify-between gap-4">
                        <span className="text-red-500">Unit Cost:</span>
                        <span className="font-bold">{payload[1]?.value ?? 0}</span>
                    </p>
                </div>
            </div>
        )
    }
    return null
}

export function FlywheelChart() {
    return (
        <div className="h-[400px] w-full p-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="h-full w-full"
            >
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorFlywheel" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#93c5fd" stopOpacity={0.5} />
                                <stop offset="95%" stopColor="#93c5fd" stopOpacity={0.1} />
                            </linearGradient>
                            <linearGradient id="colorCost" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.5} />
                                <stop offset="95%" stopColor="#ef4444" stopOpacity={0.1} />
                            </linearGradient>
                        </defs>
                        <XAxis
                            dataKey="step"
                            stroke="var(--color-muted-foreground)"
                            tickLine={false}
                            axisLine={false}
                            tick={{ fontSize: 12, fontFamily: 'var(--font-serif)' }}
                        />
                        <YAxis hide />
                        <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'var(--color-muted-foreground)', strokeWidth: 1, strokeDasharray: '4 4' }} />
                        <Area
                            type="monotone"
                            dataKey="unitCost"
                            stroke="#ef4444"
                            fill="url(#colorCost)"
                            strokeWidth={3}
                            animationDuration={2000}
                        />
                        <Area
                            type="monotone"
                            dataKey="value"
                            stroke="var(--color-secondary)"
                            fill="url(#colorFlywheel)"
                            strokeWidth={3}
                            animationDuration={2000}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </motion.div>
        </div>
    )
}
