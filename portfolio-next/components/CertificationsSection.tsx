"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { certifications } from "@/data/certifications";
import type { Certification } from "@/types/certifications";

export default function CertificationsSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const carouselRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-80px" });
    const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);

    // Responsive visible cards count
    const [visibleCount, setVisibleCount] = useState(1);

    useEffect(() => {
        const updateVisibleCount = () => {
            if (window.innerWidth >= 1024) setVisibleCount(4);
            else if (window.innerWidth >= 640) setVisibleCount(2);
            else setVisibleCount(1);
        };
        updateVisibleCount();
        window.addEventListener("resize", updateVisibleCount);
        return () => window.removeEventListener("resize", updateVisibleCount);
    }, []);

    const totalPages = Math.max(1, certifications.length - visibleCount + 1);

    // Mouse drag-to-scroll handlers
    const handleMouseDown = (e: React.MouseEvent) => {
        if (!carouselRef.current) return;
        setIsDragging(true);
        setStartX(e.pageX - carouselRef.current.offsetLeft);
        setScrollLeft(carouselRef.current.scrollLeft);
    };

    const handleMouseLeave = () => {
        setIsDragging(false);
    };

    const handleMouseUp = () => {
        setIsDragging(false);
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDragging || !carouselRef.current) return;
        e.preventDefault();
        const x = e.pageX - carouselRef.current.offsetLeft;
        const walk = (x - startX) * 2; // Scroll speed multiplier
        carouselRef.current.scrollLeft = scrollLeft - walk;
    };

    // Track scroll position to update dots
    const handleScroll = () => {
        if (!carouselRef.current) return;
        const container = carouselRef.current;
        const scrollPos = container.scrollLeft;
        const itemWidth = container.scrollWidth / certifications.length;

        const index = Math.round(scrollPos / itemWidth);
        if (index !== activeIndex && index >= 0 && index < totalPages) {
            setActiveIndex(index);
        }
    };

    // Scroll to specific slide
    const scrollToSlide = (index: number) => {
        if (!carouselRef.current) return;
        const container = carouselRef.current;
        const itemWidth = container.scrollWidth / certifications.length;
        container.scrollTo({
            left: index * itemWidth,
            behavior: "smooth"
        });
    };

    // Escape key listener for modal
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setSelectedCert(null);
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    // Prevent scrolling when modal is open
    useEffect(() => {
        if (selectedCert) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
        return () => { document.body.style.overflow = "auto"; };
    }, [selectedCert]);

    return (
        <section ref={sectionRef} className="py-24 bg-[#0a0a0e] border-t border-slate-900 overflow-hidden" id="certifications">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    className="mb-16 text-center max-w-2xl mx-auto"
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={isInView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.9, y: 20 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <h2 className="text-4xl sm:text-5xl font-black mb-4 text-white">
                        Certifications
                    </h2>
                    <motion.p
                        className="text-lg text-slate-400"
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                    >
                        Continuous learning and verified expertise across modern development ecosystems.
                    </motion.p>
                </motion.div>

                <div className="relative">
                    <div
                        ref={carouselRef}
                        onScroll={handleScroll}
                        onMouseDown={handleMouseDown}
                        onMouseLeave={handleMouseLeave}
                        onMouseUp={handleMouseUp}
                        onMouseMove={handleMouseMove}
                        className={`flex overflow-x-auto gap-6 snap-x snap-mandatory scrollbar-hide pb-4 touch-pan-x select-none ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
                    >
                        {certifications.map((cert, index) => (
                            <motion.div
                                key={cert.id}
                                className={`group relative min-w-full sm:min-w-[calc(50%-12px)] lg:min-w-[calc(25%-18px)] snap-center rounded-2xl border border-slate-800 bg-[#0f0f13] overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_10px_40px_-15px_rgba(0,0,0,0.5)] cursor-pointer ${cert.color}`}
                                initial={{ opacity: 0, y: 30 }}
                                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                onClick={() => setSelectedCert(cert)}
                            >
                                {/* Inner ambient glow on hover */}
                                <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0" />

                                {/* Image Preview Area */}
                                <div className="relative h-48 w-full overflow-hidden border-b border-slate-800/50">
                                    <Image
                                        src={cert.image}
                                        alt={cert.title}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    />
                                    <div className="absolute inset-0 bg-[#0a0a0e]/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                                        <div className="flex items-center gap-2 text-white font-medium bg-white/10 px-4 py-2 rounded-full backdrop-blur-md border border-white/20 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                                            <span className="material-symbols-outlined text-lg">visibility</span>
                                            View Certificate
                                        </div>
                                    </div>
                                </div>

                                <div className="relative z-10 flex flex-col p-6 h-[calc(100%-12rem)] justify-between gap-4 bg-[#0f0f13]">
                                    <div className="flex justify-between items-start">
                                        <div className="p-2.5 rounded-xl bg-[#1e1933] text-slate-400 group-hover:bg-[#3713ec]/20 group-hover:text-current transition-colors duration-300">
                                            <span className="material-symbols-outlined text-[24px]">{cert.icon}</span>
                                        </div>
                                        <span className="text-xs font-bold text-slate-500 bg-slate-800/50 px-3 py-1 rounded-full group-hover:bg-slate-800 group-hover:text-slate-300 transition-colors">
                                            {cert.year}
                                        </span>
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-white mb-1.5 leading-snug group-hover:text-current transition-colors duration-300">
                                            {cert.title}
                                        </h3>
                                        <p className="text-sm text-slate-400 font-medium whitespace-nowrap overflow-hidden text-ellipsis">
                                            {cert.institution}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Navigation Arrows */}
                    <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-2 pointer-events-none z-20 hidden lg:flex">
                        <button
                            onClick={() => scrollToSlide(activeIndex - 1)}
                            disabled={activeIndex === 0}
                            className={`w-12 h-12 flex items-center justify-center rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-white transition-all duration-300 pointer-events-auto ${activeIndex === 0 ? "opacity-0 cursor-default" : "opacity-0 group-hover:opacity-100 hover:bg-white/15 hover:scale-110"}`}
                            aria-label="Previous slide"
                        >
                            <span className="material-symbols-outlined">chevron_left</span>
                        </button>
                        <button
                            onClick={() => scrollToSlide(activeIndex + 1)}
                            disabled={activeIndex >= totalPages - 1}
                            className={`w-12 h-12 flex items-center justify-center rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-white transition-all duration-300 pointer-events-auto ${activeIndex >= totalPages - 1 ? "opacity-0 cursor-default" : "opacity-0 group-hover:opacity-100 hover:bg-white/15 hover:scale-110"}`}
                            aria-label="Next slide"
                        >
                            <span className="material-symbols-outlined">chevron_right</span>
                        </button>
                    </div>

                    {/* Animated Pill Indicators */}
                    <div className="flex justify-center items-center gap-3 mt-8">
                        {Array.from({ length: totalPages }).map((_, i) => (
                            <button
                                key={i}
                                onClick={() => scrollToSlide(i)}
                                className="relative h-2 flex items-center justify-center focus:outline-none"
                                aria-label={`Go to slide ${i + 1}`}
                            >
                                <motion.div
                                    className="rounded-full"
                                    initial={false}
                                    animate={{
                                        width: activeIndex === i ? 32 : 8,
                                        height: 8,
                                        opacity: activeIndex === i ? 1 : 0.2,
                                        backgroundColor: activeIndex === i ? "#3b82f6" : "#94a3b8"
                                    }}
                                    transition={{ duration: 0.3, ease: "easeInOut" }}
                                />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Modal Lightbox */}
                <AnimatePresence>
                    {selectedCert && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-[#0a0a0e]/95 backdrop-blur-lg"
                            onClick={() => setSelectedCert(null)}
                        >
                            <motion.div
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.9, opacity: 0 }}
                                transition={{ type: "spring", damping: 30, stiffness: 350, duration: 0.35 }}
                                className="relative w-full h-[92vh] sm:h-[90vh] md:max-w-7xl bg-[#0f0f13] rounded-2xl md:rounded-3xl overflow-hidden border border-slate-800/50 shadow-2xl flex flex-col"
                                onClick={(e) => e.stopPropagation()}
                            >
                                {/* Compact Header */}
                                <div className="flex items-center justify-between px-3 py-3 sm:px-5 sm:py-4 md:px-6 md:py-5 border-b border-slate-800/30 shrink-0 bg-[#0f0f13]/60 backdrop-blur-sm gap-3">
                                    <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                                        <div className="p-2 sm:p-2.5 rounded-lg sm:rounded-xl bg-[#1e1933] text-blue-400 shrink-0">
                                            <span className="material-symbols-outlined text-[20px] sm:text-[24px]">{selectedCert.icon}</span>
                                        </div>
                                        <div className="min-w-0">
                                            <h3 className="text-sm sm:text-base md:text-lg font-bold text-white leading-tight truncate">{selectedCert.title}</h3>
                                            <p className="text-xs sm:text-xs md:text-sm text-slate-400 font-medium truncate">{selectedCert.institution} • {selectedCert.year}</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => setSelectedCert(null)}
                                        className="p-1.5 sm:p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition-all duration-300 shrink-0"
                                        aria-label="Close certificate"
                                    >
                                        <span className="material-symbols-outlined text-lg sm:text-xl">close</span>
                                    </button>
                                </div>

                                {/* Image Container - Maximized */}
                                <div className="relative w-full flex-grow overflow-hidden bg-gradient-to-b from-black/30 to-black/50">
                                    <Image
                                        src={selectedCert.image}
                                        alt={selectedCert.title}
                                        fill
                                        className="object-contain"
                                        sizes="(max-width: 640px) 95vw, (max-width: 1024px) 90vw, calc(100vw - 80px)"
                                        priority
                                        quality={100}
                                    />
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <style jsx global>{`
                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
                .scrollbar-hide {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>
        </section>
    );
}
