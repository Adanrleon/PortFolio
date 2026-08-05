"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { services } from "@/data/services";

export default function ServicesSection() {
    const ref = useRef<HTMLElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section ref={ref} className="py-24 bg-[#0a0a0e]" id="services">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    className="text-center max-w-3xl mx-auto mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Core Competencies</h2>
                    <p className="text-slate-400">
                        A curated stack of modern technologies used to build scalable applications.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.id}
                            className="group relative rounded-2xl border border-slate-800 bg-[#0f0f13] p-8 hover:border-[#3713ec]/50 transition-colors duration-300"
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                            transition={{ duration: 0.5, delay: index * 0.12 }}
                        >
                            <div className="absolute inset-0 bg-[#3713ec]/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
                            <div className="relative z-10 flex flex-col items-start gap-4">
                                <div className={`p-3 rounded-lg ${service.iconBg} ${service.iconColor} ${service.hoverText} ${service.hoverBg} transition-colors`}>
                                    <span className="material-symbols-outlined text-[32px]">{service.icon}</span>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                                    <p className="text-sm text-slate-400 leading-relaxed">{service.description}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
