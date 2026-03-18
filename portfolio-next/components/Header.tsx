"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Header() {
    const handleCenteredScroll = (sectionId: string) => {
        const element = document.querySelector(sectionId);
        if (!element) return;

        const elementRect = element.getBoundingClientRect();
        const elementTop = window.scrollY + elementRect.top;
        const elementHeight = elementRect.height;
        const viewportHeight = window.innerHeight;

        // Calcular punto para centrar la sección en el viewport
        const centerScroll = elementTop + (elementHeight / 2) - (viewportHeight / 2);

        window.scrollTo({
            top: centerScroll,
            behavior: "smooth"
        });
    };

    return (
        <motion.header
            className="fixed top-0 left-0 right-0 z-50 px-4 py-4 sm:px-10"
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            <div className="glass-panel mx-auto flex h-16 max-w-7xl items-center justify-between rounded-full px-6 shadow-lg shadow-[#3713ec]/5">
                {/* Logo */}
                <Link href="#" className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#3713ec] to-purple-600 text-white">
                        <span className="material-symbols-outlined text-[20px]">terminal</span>
                    </div>
                    <h2 className="text-white text-lg font-bold tracking-tight">DevPortfolio</h2>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {[
                        { href: "#about", label: "About" },
                        { href: "#services", label: "Services", centered: true },
                        { href: "#work", label: "Work" },
                        { href: "#process", label: "Process", centered: true },
                        { href: "#contact", label: "Contact" },
                    ].map((link) => (
                        <button
                            key={link.href}
                            onClick={() => {
                                if (link.centered) {
                                    handleCenteredScroll(link.href);
                                } else {
                                    const element = document.querySelector(link.href);
                                    element?.scrollIntoView({ behavior: "smooth" });
                                }
                            }}
                            className="text-slate-300 hover:text-white text-sm font-medium transition-colors cursor-pointer bg-transparent border-none p-0"
                        >
                            {link.label}
                        </button>
                    ))}
                </nav>

                {/* CTA Button */}
                <motion.button
                    className="flex h-10 items-center justify-center rounded-full bg-white px-5 text-sm font-bold text-black transition-colors hover:bg-slate-100"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                >
                    Let&apos;s Talk
                </motion.button>
            </div>
        </motion.header>
    );
}
