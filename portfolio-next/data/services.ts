import type { Service } from "@/types";

export const services: Service[] = [
    {
        id: 1,
        icon: "code_blocks",
        title: "React & Next.js",
        description: "Building complex, interactive UIs with state-of-the-art frameworks.",
        iconColor: "text-blue-400",
        hoverText: "group-hover:text-blue-300",
        hoverBg: "group-hover:bg-blue-900/20",
        iconBg: "bg-slate-900",
    },
    {
        id: 2,
        icon: "design_services",
        title: "UI/UX Design",
        description: "Prototyping in Figma to ensure pixel-perfect implementation.",
        iconColor: "text-purple-400",
        hoverText: "group-hover:text-purple-300",
        hoverBg: "group-hover:bg-purple-900/20",
        iconBg: "bg-slate-900",
    },
    {
        id: 3,
        icon: "style",
        title: "Tailwind CSS",
        description: "Rapidly building custom designs without fighting the stylesheet.",
        iconColor: "text-teal-400",
        hoverText: "group-hover:text-teal-300",
        hoverBg: "group-hover:bg-teal-900/20",
        iconBg: "bg-slate-900",
    },
    {
        id: 4,
        icon: "bolt",
        title: "Performance",
        description: "Optimizing for Core Web Vitals, SEO, and accessibility.",
        iconColor: "text-yellow-400",
        hoverText: "group-hover:text-yellow-300",
        hoverBg: "group-hover:bg-yellow-900/20",
        iconBg: "bg-slate-900",
    },
];
