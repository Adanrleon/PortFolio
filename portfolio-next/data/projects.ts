import type { Project } from "@/types";

export const projects: Project[] = [
    {
        id: 1,
        title: "Nexus Financial Dashboard",
        description:
            "A comprehensive financial analytics platform handling real-time data visualization. Built with Next.js and D3.js for high-performance charting.",
        category: "FinTech",
        tags: [
            { label: "React", color: "text-blue-300", border: "border-blue-900/30" },
            { label: "TypeScript", color: "text-blue-300", border: "border-blue-900/30" },
            { label: "Tailwind", color: "text-blue-300", border: "border-blue-900/30" },
        ],
        imageUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuAHUN9eFyQXDXFbI5qkRrMElVfgh_yANh3FZEVXjceur323qPki9fE3v7nGbHPES0k_u1ZZ4W057Dc-1CKfFMYljnzW5iqFTqUT2qsO3KGxUbNYvzsGfQ2FS9vwRpyVK6enxlhMDbZoWZOUivguPQsQUtJwtezXDrzv4KqhGN18FhgYWqyZf5s--oZDLck-R4XGMGE0QkiTIXP31q74lj4UzOJBh67EY_zfQm4yVZsstC-OkN5p8VaRKtYsFKC15K2ZHzOErq7RPfE4",
        imageAlt: "Dashboard interface for FinTech application",
        reversed: false,
    },
    {
        id: 2,
        title: "Lumina Fashion Store",
        description:
            "A headless Shopify storefront designed for maximum conversion. Features smooth page transitions and an advanced filtering system.",
        category: "E-Commerce",
        tags: [
            { label: "Shopify", color: "text-purple-300", border: "border-purple-900/30" },
            { label: "Next.js", color: "text-purple-300", border: "border-purple-900/30" },
            { label: "Framer Motion", color: "text-purple-300", border: "border-purple-900/30" },
        ],
        imageUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBcydgjs0ISgED2YaGdmKbJ5ysqjmu2OjCUkj7ypI6flsITF-i_cLTCyZe8_hMYnnA-z3NAnn2UL8AQmwBq-DM4xiaAC2bsbHccsRk-cS-AUx8OSh-0AzrnGKnUlRBKFifPH8IURQnsITkrkgTYm9B6aOOGh86QovbSluLjcVOoskhzWpXn5tL49rM_Jcq_CqnEWQ7sSCeP0fDkoqwQrDKKzPsn6wo7UHTR_2IFJkGaCWYGVb0Ql8sjzur9WrFn_V3uiNO40N-0Ru_4",
        imageAlt: "E-commerce mobile application interface showing product grid",
        reversed: true,
    },
];
