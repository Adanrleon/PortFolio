"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function AboutSection() {
    const ref = useRef<HTMLElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const stats = [
        { value: "15+", label: "Projects Built" },
        { value: "2+", label: "Years Coding" },
        { value: "5+", label: "Core Technologies" },
    ];

    return (
        <section ref={ref} className="h-screen bg-[#050505] relative flex items-center" id="about">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-center">
                <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-10 lg:gap-16 items-center max-w-[1120px] w-full">
                    {/* Left: Portrait */}
                    <motion.div
                        className="relative order-2 lg:order-1"
                        initial={{ opacity: 0, x: -40 }}
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        {/* Vibrating Glow Blob Behind Photo */}
                        <motion.div
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-tr from-[#3713ec]/40 via-purple-500/20 to-teal-400/20 rounded-full blur-[70px] -z-10"
                            animate={{
                                scale: [1, 1.1, 1],
                                rotate: [0, 90, 0]
                            }}
                            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                        />

                        {/* Floating Image Container */}
                        <motion.div
                            className="relative h-[55vh] w-full sm:w-[320px] max-w-xs mx-auto lg:mx-0 rounded-2xl overflow-hidden border border-slate-700/50 shadow-[0_0_40px_-10px_rgba(55,19,236,0.3)]"
                            animate={{ y: [0, -15, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/20 to-transparent z-10" />
                            <Image
                                src="/about-me.jpg"
                                alt="Adan León - Engineering meets Design"
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                        </motion.div>
                    </motion.div>

                    {/* Right: Content */}
                    <motion.div
                        className="order-1 lg:order-2 lg:max-w-[736px] w-full"
                        initial={{ opacity: 0, x: 40 }}
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                        >
                            <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-[#3713ec] to-[#3713ec] font-bold tracking-widest uppercase mb-3 inline-block">
                                About Me
                            </h2>
                            <h3 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
                                Engineering meets <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-[#3713ec]">Design</span>
                            </h3>
                            <p className="text-slate-400 text-lg leading-relaxed mb-8">
                                I bridge the gap between design and development, creating seamless digital products
                                that look beautiful and perform flawlessly. With a background in both fine arts and
                                computer science, I bring a unique perspective to every project.
                            </p>
                        </motion.div>

                        {/* Stats Section with Colorful Accent & Staggered Entry */}
                        <div className="relative pt-8 mt-4 border-t border-slate-800/60">
                            {/* Animated colorful top border */}
                            <motion.div
                                className="absolute -top-px left-0 h-[2px] bg-gradient-to-r from-[#3713ec] via-purple-500 to-teal-400"
                                initial={{ width: 0 }}
                                animate={isInView ? { width: "100%" } : { width: 0 }}
                                transition={{ duration: 1, delay: 0.6, ease: "circOut" }}
                            />

                            <div className="grid grid-cols-3 gap-6">
                                {stats.map((stat, index) => (
                                    <motion.div
                                        key={stat.label}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                                        transition={{ duration: 0.5, delay: 0.8 + (index * 0.15) }}
                                        className="group"
                                    >
                                        <p className="text-3xl sm:text-4xl font-black text-white mb-2 group-hover:text-teal-400 transition-colors duration-300">
                                            {stat.value}
                                        </p>
                                        <p className="text-sm font-medium text-slate-500 uppercase tracking-wide group-hover:text-slate-300 transition-colors">
                                            {stat.label}
                                        </p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
