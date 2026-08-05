"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { processSteps } from "@/data/process";

export default function ProcessSection() {
    const ref = useRef<HTMLElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section ref={ref} className="py-24 bg-[#0a0a0e] border-t border-slate-900" id="process">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    className="mb-16 text-center max-w-2xl mx-auto"
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={isInView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.9, y: 20 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <h2 className="text-4xl sm:text-5xl font-black mb-4 text-white"> How I Work </h2>
                    <motion.p
                        className="text-lg text-slate-400"
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                    >
                        A systematic approach to transforming complex problems into elegant, scalable digital experiences.
                    </motion.p>
                </motion.div>

                <div className="relative mt-20 md:mt-24">
                    {/* Background Line (Dim) */}
                    <div className="absolute top-8 left-[10%] w-[80%] h-[2px] bg-slate-800 hidden md:block z-0" />

                    {/* Animated Foreground Line (Gradient) */}
                    <motion.div
                        className="absolute top-8 left-[10%] h-[2px] bg-gradient-to-r from-[#3713ec] via-purple-500 to-teal-400 hidden md:block z-0 origin-left"
                        initial={{ scaleX: 0 }}
                        animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                        transition={{ duration: 1.5, ease: "easeInOut", delay: 0.2 }}
                        style={{ width: "80%" }}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
                        {processSteps.map((step, index) => (
                            <motion.div
                                key={step.id}
                                className="relative flex flex-col items-center text-center group z-10"
                                initial={{ opacity: 0, y: 40 }}
                                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                                transition={{ duration: 0.6, delay: index * 0.2 + 0.4 }}
                            >
                                {/* Glowing Pulse Effect Background */}
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-[#3713ec]/20 opacity-0 group-hover:opacity-100 group-hover:scale-150 transition-all duration-500 blur-xl" />

                                {/* Icon Container */}
                                <motion.div
                                    className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#0a0a0e] border-2 border-slate-700 text-slate-400 transition-all duration-300 group-hover:border-[#3713ec] group-hover:text-white group-hover:shadow-[0_0_30px_-5px_#3713ec] group-hover:-translate-y-2 mb-6"
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <span className="material-symbols-outlined text-[28px]">{step.icon}</span>
                                </motion.div>

                                {/* Content */}
                                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#3713ec] transition-colors duration-300">{step.title}</h3>
                                <p className="text-sm text-slate-400 px-2 leading-relaxed group-hover:text-slate-300 transition-colors duration-300">{step.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
