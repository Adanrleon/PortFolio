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
                    className="mb-16 text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-3xl sm:text-4xl font-bold text-white">How I Work</h2>
                </motion.div>

                <div className="relative">
                    <div className="absolute top-8 left-0 w-full h-0.5 bg-slate-800 hidden md:block" />
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {processSteps.map((step, index) => (
                            <motion.div
                                key={step.id}
                                className="relative flex flex-col items-center text-center group"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                                transition={{ duration: 0.5, delay: index * 0.15 }}
                            >
                                <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-[#1e1933] border-2 border-slate-700 text-white transition-colors group-hover:border-[#3713ec] group-hover:text-[#3713ec] mb-6">
                                    <span className="material-symbols-outlined text-[32px]">{step.icon}</span>
                                </div>
                                <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                                <p className="text-sm text-slate-400 px-4">{step.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
