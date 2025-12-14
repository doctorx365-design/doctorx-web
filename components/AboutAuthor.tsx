"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export function AboutAuthor() {
    return (
        <section className="relative w-full overflow-hidden bg-[#FDFBF7] text-[#333333]">
            {/* Transition Line */}
            <div className="mx-auto h-px w-full max-w-7xl bg-gradient-to-r from-transparent via-[#333333]/20 to-transparent" />

            <div className="mx-auto grid max-w-7xl grid-cols-1 md:grid-cols-[40%_60%]">

                {/* Left Column: Profile Card */}
                <div className="relative flex flex-col items-center justify-center p-6 md:p-12 md:border-r md:border-[#333333]/10 border-b border-[#333333]/10 md:border-b-0">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="relative w-full max-w-[300px]"
                    >
                        <div className="aspect-[3/4] overflow-hidden rounded-sm bg-[#333333]/5 shadow-xl transition-transform hover:scale-[1.02] duration-500">
                            <Image
                                src="/doctor-profile.png"
                                alt="Doctor X Profile"
                                fill
                                className="object-cover grayscale contrast-125 selection:bg-none"
                            />
                        </div>
                        <div className="mt-8 text-center">
                            <h3 className="font-script text-4xl text-[#333333]">Doctor X</h3>
                            <p className="mt-2 font-sans text-sm uppercase tracking-[0.2em] text-[#333333]/60">Medical Investor</p>
                        </div>
                    </motion.div>
                </div>

                {/* Right Column: Narrative */}
                <div className="relative flex flex-col justify-center p-6 lg:p-24">
                    {/* Watermark Background */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
                        <Image
                            src="/caduceus-candlestick-watermark.png"
                            alt="Watermark"
                            width={600}
                            height={600}
                            className="object-contain"
                        />
                    </div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
                        className="relative z-10"
                    >
                        <h2 className="mb-8 font-serif text-4xl font-bold leading-tight md:text-6xl">
                            From the Clinic to Capital Allocation.
                        </h2>

                        <div className="space-y-6 font-body text-base md:text-lg leading-relaxed text-[#555555]">
                            <p>
                                My journey began not in a boardroom, but at the bedside.
                                Years of navigating complex pathologies taught me a simple truth:
                                <strong className="text-[#333333]"> true value lies in the correct diagnosis.</strong>
                            </p>
                            <p>
                                Today, I apply that same diagnostic rigor to the markets.
                                In an era where AI is commoditizing intelligence, I look for the companies
                                building the wisdom layer—the unassailable moats of proprietary data and domain expertise.
                            </p>
                        </div>

                        {/* Call-to-Action Buttons */}
                        <div className="mt-12 flex flex-col sm:flex-row gap-4">
                            <a href="#" className="group relative overflow-hidden rounded-full border border-[#333333] bg-transparent px-8 py-3 text-sm font-semibold uppercase tracking-wider text-[#333333] transition-all hover:text-white text-center">
                                <span className="relative z-10">Read on Substack</span>
                                <div className="absolute inset-0 -translate-x-full bg-[#333333] transition-transform duration-300 ease-out group-hover:translate-x-0" />
                            </a>
                            <a href="#" className="group relative overflow-hidden rounded-full border border-[#333333] bg-transparent px-8 py-3 text-sm font-semibold uppercase tracking-wider text-[#333333] transition-all hover:text-white text-center">
                                <span className="relative z-10">Follow on X</span>
                                <div className="absolute inset-0 -translate-x-full bg-[#333333] transition-transform duration-300 ease-out group-hover:translate-x-0" />
                            </a>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
