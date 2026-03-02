"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function AboutSection() {
    const ref = useRef<HTMLElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const stats = [
        { value: "50+", label: "Projects Completed" },
        { value: "6+", label: "Years Experience" },
        { value: "30+", label: "Happy Clients" },
    ];

    return (
        <section ref={ref} className="py-24 bg-[#050505] relative" id="about">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Left: Portrait */}
                    <motion.div
                        className="relative order-2 lg:order-1"
                        initial={{ opacity: 0, y: 40 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                        transition={{ duration: 0.7 }}
                    >
                        <div className="relative aspect-square max-w-md mx-auto rounded-2xl overflow-hidden border border-slate-800">
                            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent z-10" />
                            <Image
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMlVKEywTZUzvwROglvxGp1tKpUSKCv49eQ0xjESsvsuYIwjyjwi4_YliHNEgozZLODFNsBPn4nzQQwY0rg-alXyN-3-cAL-3sxxmZu-nL4uS74rNqHUfJ1Cz1ldpcIvJ5WCSy11q4GBO0YU2bU9ToxH0SDoiEFlnoIAj_wUn7anGRBnDr7eS7Yp0DQB1zH4OLnuA0jEJpq16CmY8N9s1q7QI0XRS0rBhTFNIfSceedtw3kH_W6maUlRSfNxowfaoRx6iBH6CnIAbP"
                                alt="Portrait of a developer in a modern office setting"
                                fill
                                className="object-cover filter grayscale contrast-125 hover:grayscale-0 transition-all duration-700"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                        </div>
                        <div className="absolute -bottom-6 -right-6 lg:right-0 z-20 glass-panel p-6 rounded-2xl shadow-xl max-w-[200px]">
                            <div className="flex items-center gap-3 mb-2">
                                <span className="material-symbols-outlined text-yellow-400">star</span>
                                <span className="text-white font-bold">5.0 Rating</span>
                            </div>
                            <p className="text-xs text-slate-400">
                                Consistent top-rated delivery across all freelance platforms.
                            </p>
                        </div>
                    </motion.div>

                    {/* Right: Content */}
                    <motion.div
                        className="order-1 lg:order-2"
                        initial={{ opacity: 0, y: 40 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                    >
                        <h2 className="text-[#3713ec] font-semibold tracking-wide uppercase mb-3">About Me</h2>
                        <h3 className="text-3xl sm:text-4xl font-bold text-white mb-6">Engineering meets Design</h3>
                        <p className="text-slate-400 text-lg leading-relaxed mb-10">
                            I bridge the gap between design and development, creating seamless digital products
                            that look beautiful and perform flawlessly. With a background in both fine arts and
                            computer science, I bring a unique perspective to every project.
                        </p>
                        <div className="grid grid-cols-3 gap-4 border-t border-slate-800 pt-8">
                            {stats.map((stat) => (
                                <div key={stat.label}>
                                    <p className="text-4xl font-bold text-white mb-1">{stat.value}</p>
                                    <p className="text-sm text-slate-500">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
