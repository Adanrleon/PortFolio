import type { Service } from "@/types";

export const services: Service[] = [
    {
        id: 1,
        icon: "code_blocks",
        title: "Frontend Development",
        description: "Building scalable and highly interactive web applications. Powered by React, Next.js, and TypeScript.",
        iconColor: "text-blue-400",
        hoverText: "group-hover:text-blue-300",
        hoverBg: "group-hover:bg-blue-900/20",
        iconBg: "bg-slate-900",
    },
    {
        id: 2,
        icon: "design_services",
        title: "UI/UX Design",
        description: "Creating intuitive digital experiences and pixel-perfect prototypes. Designed primarily using Figma.",
        iconColor: "text-purple-400",
        hoverText: "group-hover:text-purple-300",
        hoverBg: "group-hover:bg-purple-900/20",
        iconBg: "bg-slate-900",
    },
    {
        id: 3,
        icon: "style",
        title: "Responsive Styling",
        description: "Crafting modern, fluid, and structurally consistent aesthetic layouts. Developed rapidly with Tailwind CSS.",
        iconColor: "text-teal-400",
        hoverText: "group-hover:text-teal-300",
        hoverBg: "group-hover:bg-teal-900/20",
        iconBg: "bg-slate-900",
    },
    {
        id: 4,
        icon: "bolt",
        title: "Web Optimization",
        description: "Enhancing application speed, accessibility, and search engine visibility. Focused on Core Web Vitals and SEO metrics.",
        iconColor: "text-yellow-400",
        hoverText: "group-hover:text-yellow-300",
        hoverBg: "group-hover:bg-yellow-900/20",
        iconBg: "bg-slate-900",
    },
];
