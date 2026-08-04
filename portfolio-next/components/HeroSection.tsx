"use client";

import { motion } from "framer-motion";
import StrokeText from "./StrokeText";

export default function HeroSection() {
    return (
        <section className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-4">
            {/* Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[500px] bg-[#3713ec]/20 blur-[120px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                    {/* Left: Text Content */}
                    <div className="flex-1 text-center lg:text-left">

                        <motion.h1
                            className="mb-6 flex flex-col items-center lg:items-start gap-0"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.25 }}
                        >
                            <StrokeText
                                text="Building"
                                strokeColor="#a78bfa"
                                fillColor="#ffffff"
                                strokeWidth={1}
                                fontSize={100}
                                fontWeight={900}
                                letterSpacing={-4}
                                drawDuration={1.4}
                                fillDelay={0.15}
                                trigger="scroll"
                                align="left"
                            />
                            <StrokeText
                                text="Digital Excellence"
                                strokeColor="#3713ec"
                                fillColor="#a78bfa"
                                strokeWidth={1}
                                fontSize={100}
                                fontWeight={900}
                                letterSpacing={-4}
                                drawDuration={1.6}
                                fillDelay={0.2}
                                trigger="scroll"
                                align="left"
                            />
                        </motion.h1>

                        <motion.p
                            className="mb-8 max-w-2xl text-lg text-slate-400 sm:text-xl lg:mx-0 mx-auto leading-relaxed"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                        >
                            Junior Frontend Developer &amp; UI/UX Designer crafting high-performance web
                            experiences with a Silicon Valley aesthetic.
                        </motion.p>

                        <motion.div
                            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.55 }}
                        >
                            <motion.button
                                className="inline-flex h-14 items-center justify-center rounded-full bg-[#3713ec] px-8 text-base font-bold text-white transition-all hover:bg-[#3713ec]/90 hover:shadow-lg hover:shadow-[#3713ec]/25"
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.97 }}
                                onClick={() => {
                                    document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" });
                                }}
                            >
                                View My Work
                                <span className="material-symbols-outlined ml-2 text-sm">arrow_outward</span>
                            </motion.button>
                            <motion.button
                                className="inline-flex h-14 items-center justify-center rounded-full border border-slate-700 bg-transparent px-8 text-base font-bold text-white transition-all hover:bg-slate-800 hover:border-slate-600"
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.97 }}
                                onClick={() => {
                                    const link = document.createElement('a');
                                    link.href = '/CV.pdf';
                                    link.download = 'CV.pdf';
                                    document.body.appendChild(link);
                                    link.click();
                                    document.body.removeChild(link);
                                }}
                            >
                                Download Resume
                                <span className="material-symbols-outlined ml-2 text-sm">download</span>
                            </motion.button>
                        </motion.div>
                    </div>

                    {/* Right: 3D Code Card */}
                    <motion.div
                        className="flex-1 w-full max-w-lg lg:max-w-none relative"
                        initial={{ opacity: 0, x: 60 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7, delay: 0.5 }}
                    >
                        <motion.div
                            className="relative z-10 rounded-2xl border border-slate-800 bg-[#0f0f13] p-6 shadow-2xl shadow-[#3713ec]/10"
                            initial={{ rotate: 3 }}
                            whileHover={{ rotate: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <div className="flex items-center gap-2 mb-4 border-b border-slate-800 pb-4">
                                <div className="h-3 w-3 rounded-full bg-red-500" />
                                <div className="h-3 w-3 rounded-full bg-yellow-500" />
                                <div className="h-3 w-3 rounded-full bg-green-500" />
                                <div className="ml-auto text-xs text-slate-500 font-mono">App.tsx</div>
                            </div>

                            <div className="space-y-3 font-mono text-sm">
                                <div className="flex">
                                    <span className="text-purple-400 w-8">1</span>
                                    <span className="text-pink-400">import</span>
                                    <span className="text-white ml-2">{"{ Motion }"}</span>
                                    <span className="text-pink-400 ml-2">from</span>
                                    <span className="text-green-400 ml-2">&apos;framer-motion&apos;</span>;
                                </div>
                                <div className="flex"><span className="text-slate-600 w-8">2</span></div>
                                <div className="flex">
                                    <span className="text-slate-600 w-8">3</span>
                                    <span className="text-pink-400">const</span>
                                    <span className="text-blue-400 ml-2">Experience</span>
                                    <span className="text-white ml-1">=</span>
                                    <span className="text-yellow-300 ml-1">()</span>
                                    <span className="text-pink-400 ml-1">=&gt;</span>
                                    <span className="text-yellow-300 ml-1">{"{"}</span>
                                </div>
                                <div className="flex">
                                    <span className="text-slate-600 w-8">4</span>
                                    <span className="ml-4 text-pink-400">return</span>
                                    <span className="text-blue-300 ml-1">(</span>
                                </div>
                                <div className="flex">
                                    <span className="text-slate-600 w-8">5</span>
                                    <span className="ml-8"><span className="text-blue-300">&lt;</span><span className="text-green-300">HeroSection</span></span>
                                </div>
                                <div className="flex">
                                    <span className="text-slate-600 w-8">6</span>
                                    <span className="ml-12 text-purple-300">title</span>
                                    <span className="text-white">=</span>
                                    <span className="text-green-400">&quot;Digital Excellence&quot;</span>
                                </div>
                                <div className="flex">
                                    <span className="text-slate-600 w-8">7</span>
                                    <span className="ml-12 text-purple-300">animate</span>
                                    <span className="text-white">=</span>
                                    <span className="text-blue-300">{"{"}</span><span className="text-yellow-300">true</span><span className="text-blue-300">{"}"}</span>
                                </div>
                                <div className="flex">
                                    <span className="text-slate-600 w-8">8</span>
                                    <span className="ml-8 text-blue-300">/&gt;</span>
                                </div>
                                <div className="flex">
                                    <span className="text-slate-600 w-8">9</span>
                                    <span className="ml-4 text-blue-300">)</span>
                                </div>
                                <div className="flex">
                                    <span className="text-slate-600 w-8">10</span>
                                    <span className="text-yellow-300">{"}"}</span>;
                                </div>
                            </div>
                        </motion.div>
                        <div className="absolute inset-0 -z-10 translate-x-4 translate-y-4 rounded-2xl border border-slate-800 bg-[#0f0f13]/50" />
                    </motion.div>
                </div>
            </div>

            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 text-slate-500">
                <span className="text-xs uppercase tracking-widest">Scroll</span>
                <span className="material-symbols-outlined animate-bounce">keyboard_arrow_down</span>
            </div>
        </section>
    );
}
