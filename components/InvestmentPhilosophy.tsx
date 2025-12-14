"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export function InvestmentPhilosophy() {
    return (
        <section className="relative min-h-screen w-full overflow-hidden bg-[#FDFBF7] px-6 py-12 md:px-4 md:py-24 text-[#333333]">
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-24 items-center">

                {/* Left Column: Text */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-20%" }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="flex flex-col justify-center"
                >
                    <span className="mb-6 inline-block font-sans text-sm font-semibold uppercase tracking-widest text-[#D4A373]">
                        Decoupling Cost from Value
                    </span>
                    <h2 className="mb-8 font-serif text-4xl font-bold leading-tight md:text-6xl lg:text-8xl">
                        The Scissors Effect
                    </h2>

                    <div className="space-y-8 font-body text-xl leading-relaxed text-[#555555]">
                        <p>
                            Historically, diagnostic precision was directly correlated with cost.
                            The more accurate the insight, the more expensive the expert.
                            <strong className="text-[#333333]"> We are breaking this iron law.</strong>
                        </p>

                        <blockquote className="border-l-4 border-[#D4A373] pl-6 py-2 my-8 italic text-2xl text-[#333333]">
                            "In the age of AI, intelligence becomes a commodity, but wisdom remains the asset."
                        </blockquote>

                        <div className="space-y-4">
                            <div className="flex items-start gap-4">
                                <div className="mt-2 h-px w-8 bg-[#EF4444]" />
                                <div>
                                    <h4 className="font-serif text-lg font-bold text-[#333333]">Blade 1: Zero Marginal Cost</h4>
                                    <p className="text-lg">AI reduces the marginal cost of medical cognition and data processing effectively to zero.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="mt-2 h-px w-8 bg-[#4338ca]" />
                                <div>
                                    <h4 className="font-serif text-lg font-bold text-[#333333]">Blade 2: Compounding Value</h4>
                                    <p className="text-lg">The intrinsic value of the network and diagnostic accuracy compounds over time.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Right Column: Visual */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-20%" }}
                    transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
                    className="relative flex items-center justify-center"
                >
                    <div className="relative aspect-square w-full max-w-lg overflow-hidden rounded-sm border border-[#333333]/10 bg-white p-4 shadow-2xl">
                        <div className="absolute inset-0 bg-[#FDFBF7] opacity-50" />
                        <Image
                            src="/history-meets-future.png"
                            alt="Industrial revolution steam engine overlaid with digital data lines"
                            width={1024}
                            height={1024}
                            className="h-full w-full object-cover grayscale sepia-[.3]"
                        />
                        {/* Overlay Accent Lines */}
                        <div className="absolute inset-0 pointer-events-none">
                            <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                                <line x1="0" y1="100" x2="100" y2="0" stroke="rgba(239, 68, 68, 0.1)" strokeWidth="0.5" />
                                <line x1="0" y1="80" x2="100" y2="20" stroke="rgba(67, 56, 202, 0.1)" strokeWidth="0.5" />
                            </svg>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
