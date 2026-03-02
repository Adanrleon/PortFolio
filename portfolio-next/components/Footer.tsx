"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Footer() {
    const ref = useRef<HTMLElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <footer ref={ref} className="relative overflow-hidden py-24 bg-gradient-to-br from-[#0f0f13] to-black" id="contact">
            <div
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                    backgroundImage:
                        "url(\"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjAwIDIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZmlsdGVyIGlkPSJub2lzZUZpbHRlciI+PHZlRmllclR1cmJ1bGVuY2UgdHlwZT0iZnJhY3RhbE5vaXNlIiBiYXNlRnJlcXVlbmN5PSIwLjY1IiBudW1PY3RhdmVzPSIzIiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI25vaXNlRmlsdGVyKSIgb3BhY2l0eT0iMC4wNSIvPjwvc3ZnPg==\")",
                }}
            />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                <motion.h2
                    className="text-5xl sm:text-7xl font-black text-white mb-8 tracking-tight"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.7 }}
                >
                    Ready to start <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3713ec] to-purple-500">
                        the next big thing?
                    </span>
                </motion.h2>

                <motion.p
                    className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.6, delay: 0.15 }}
                >
                    I&apos;m currently available for freelance projects. Let&apos;s build something amazing together.
                </motion.p>

                <motion.button
                    className="inline-flex h-16 items-center justify-center rounded-full bg-white px-10 text-lg font-bold text-black transition-shadow hover:shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)]"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                >
                    Start a Project
                </motion.button>

                <div className="mt-24 pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm">
                    <p>© {new Date().getFullYear()} DevPortfolio. All rights reserved.</p>
                    <div className="flex gap-6">
                        {[
                            { href: "#", label: "LinkedIn" },
                            { href: "#", label: "GitHub" },
                            { href: "#", label: "Twitter" },
                        ].map((link) => (
                            <Link key={link.label} href={link.href} className="hover:text-white transition-colors">
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
