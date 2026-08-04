"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { href: "#about", label: "About" },
        { href: "#services", label: "Services", centered: true },
        { href: "#work", label: "Work" },
        { href: "#process", label: "Process", centered: true },
        { href: "#contact", label: "Contact" },
    ];

    const handleCenteredScroll = (sectionId: string) => {
        const element = document.querySelector(sectionId);
        if (!element) return;

        const elementRect = element.getBoundingClientRect();
        const elementTop = window.scrollY + elementRect.top;
        const elementHeight = elementRect.height;
        const viewportHeight = window.innerHeight;

        const centerScroll = elementTop + elementHeight / 2 - viewportHeight / 2;

        window.scrollTo({
            top: centerScroll,
            behavior: "smooth"
        });
    };

    const handleLinkClick = (link: typeof navLinks[number]) => {
        setIsOpen(false);

        if (link.centered) {
            handleCenteredScroll(link.href);
        } else {
            const element = document.querySelector(link.href);
            element?.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <motion.header
            className="fixed top-0 left-0 right-0 z-50 px-4 py-4 sm:px-10"
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            <div className="hidden md:flex glass-panel mx-auto w-full max-w-[calc(100vw-2rem)] md:w-fit items-center justify-between gap-10 rounded-full px-4 sm:px-6 md:px-8 py-4 shadow-lg shadow-[#3713ec]/5 relative">
                <nav className="flex items-center gap-10">
                    {navLinks.map((link) => (
                        <button
                            key={link.href}
                            onClick={() => handleLinkClick(link)}
                            className="text-slate-300 hover:text-white text-sm font-medium tracking-wide transition-colors cursor-pointer bg-transparent border-none p-0"
                        >
                            {link.label}
                        </button>
                    ))}
                </nav>
                <motion.a
                    href="https://wa.me/18293766606"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-11 inline-flex items-center justify-center rounded-full bg-white px-5 text-sm font-bold text-black transition-colors hover:bg-slate-100"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                >
                    Let&apos;s Talk
                </motion.a>
            </div>

            <div className="md:hidden flex justify-end px-4 py-2">
                <button
                    type="button"
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isOpen}
                    onClick={() => setIsOpen((prev) => !prev)}
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-700 bg-slate-950 text-white transition-colors hover:bg-slate-900"
                >
                    <span className="relative block h-5 w-5">
                        <span
                            className={`absolute left-0 top-0 h-[2px] w-full bg-white transition-transform duration-300 ${isOpen ? "translate-y-2 rotate-45" : "-translate-y-1"}`}
                        />
                        <span
                            className={`absolute left-0 top-1/2 h-[2px] w-full bg-white transition-opacity duration-300 ${isOpen ? "opacity-0" : "opacity-100"}`}
                        />
                        <span
                            className={`absolute left-0 bottom-0 h-[2px] w-full bg-white transition-transform duration-300 ${isOpen ? "-translate-y-2 -rotate-45" : "translate-y-1"}`}
                        />
                    </span>
                </button>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute right-4 top-full mt-2 w-[calc(100vw-2rem)] max-w-[220px] md:hidden"
                    >
                        <nav className="flex flex-col gap-2 p-0">
                            {navLinks.map((link) => (
                                <button
                                    key={link.href}
                                    type="button"
                                    onClick={() => handleLinkClick(link)}
                                    className="w-full rounded-2xl px-4 py-3 text-left text-white transition-colors hover:bg-white/10"
                                >
                                    {link.label}
                                </button>
                            ))}
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
