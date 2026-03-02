"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { projects } from "@/data/projects";
import type { Project } from "@/types";

function ProjectRow({ project, index }: { project: Project; index: number }) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-60px" });
    const direction = project.reversed ? 1 : -1;

    return (
        <motion.div
            ref={ref}
            className="group grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
            initial={{ opacity: 0, x: direction * 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: direction * 60 }}
            transition={{ duration: 0.7, delay: index * 0.1 }}
        >
            <div className={`${project.reversed ? "lg:order-2" : ""} relative overflow-hidden rounded-2xl aspect-video bg-slate-800 border border-slate-800`}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity" />
                <Image
                    src={project.imageUrl}
                    alt={project.imageAlt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute top-4 left-4 z-20 bg-black/50 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full text-xs font-medium text-white">
                    {project.category}
                </div>
            </div>

            <div className={`${project.reversed ? "lg:order-1 lg:pr-8" : "lg:pl-8"} flex flex-col gap-4`}>
                <h3 className="text-2xl sm:text-3xl font-bold text-white group-hover:text-[#3713ec] transition-colors">
                    {project.title}
                </h3>
                <p className="text-slate-400 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                        <span key={tag.label} className={`px-3 py-1 bg-[#1e1933] ${tag.color} text-xs rounded-full border ${tag.border}`}>
                            {tag.label}
                        </span>
                    ))}
                </div>
                <div className="flex gap-4">
                    <motion.button
                        className="flex items-center gap-2 text-white font-semibold hover:text-[#3713ec] transition-colors"
                        whileHover={{ x: 4 }}
                    >
                        View Case Study <span className="material-symbols-outlined text-sm">arrow_outward</span>
                    </motion.button>
                </div>
            </div>
        </motion.div>
    );
}

export default function WorkSection() {
    const headerRef = useRef<HTMLDivElement>(null);
    const isHeaderInView = useInView(headerRef, { once: true });

    return (
        <section className="py-24 bg-[#050505]" id="work">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    ref={headerRef}
                    className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.6 }}
                >
                    <div>
                        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Selected Work</h2>
                        <p className="text-slate-400">Recent projects that define my standard of quality.</p>
                    </div>
                    <Link href="#" className="text-white hover:text-[#3713ec] transition-colors flex items-center gap-2 font-medium">
                        View All Projects <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </Link>
                </motion.div>

                <div className="space-y-16">
                    {projects.map((project, index) => (
                        <ProjectRow key={project.id} project={project} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}
