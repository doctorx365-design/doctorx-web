"use client"

import dynamic from "next/dynamic"

const FlywheelChart = dynamic(() => import("./FlywheelChart").then((mod) => mod.FlywheelChart), { ssr: false })
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

export function Hero() {
    return (
        <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-4 py-24 text-center">
            {/* Subtle Background Glow */}
            <div className="absolute top-[-20%] left-[-10%] h-[500px] w-[500px] rounded-full bg-primary/5 blur-[100px]" />
            <div className="absolute bottom-[-20%] right-[-10%] h-[500px] w-[500px] rounded-full bg-secondary/5 blur-[100px]" />

            <div className="z-10 mx-auto max-w-5xl space-y-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <span className="inline-block rounded-full bg-secondary/10 px-4 py-1.5 text-sm font-medium text-secondary border border-secondary/20">
                        Heritage Tech
                    </span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-6xl md:text-8xl"
                >
                    Intelligence, Compounded.
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="mx-auto max-w-2xl text-2xl text-muted-foreground font-serif leading-relaxed"
                >
                    Proprietary data network creating an unassailable diagnostic advantage.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="flex flex-wrap justify-center gap-4"
                >
                    <button className="flex items-center gap-2 rounded-full bg-primary px-8 py-3 text-lg font-semibold text-primary-foreground hover:bg-primary/90 transition-all cursor-pointer shadow-lg hover:shadow-xl">
                        Review Investment Thesis <ArrowRight className="h-5 w-5" />
                    </button>
                    <button className="rounded-full border border-border bg-background/50 px-8 py-3 text-lg font-semibold text-foreground hover:bg-muted transition-all cursor-pointer backdrop-blur-sm">
                        Learn More
                    </button>
                </motion.div>

                {/* Chart Section */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="mt-16 w-full rounded-xl border border-border bg-white/50 p-4 shadow-xl backdrop-blur-sm"
                >
                    <FlywheelChart />
                </motion.div>
            </div>
        </section>
    )
}
