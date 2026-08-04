import type { Project } from "@/types";

export const projects: Project[] = [
    {
        id: 1,
        title: "Laboratory Management System",
        description:
            "Laboratory Management System is a full-stack web application designed to streamline the laboratory testing workflow, from sample registration to final certification. It features role-based access, automated test assignment, real-time sample tracking, result validation, and PDF certificate generation, providing an efficient and traceable laboratory management process.",
        category: "Web App",
        tags: [
            { label: "React", color: "text-blue-300", border: "border-blue-900/30" },
            { label: "TypeScript", color: "text-blue-300", border: "border-blue-900/30" },
            { label: "Tailwind CSS", color: "text-blue-300", border: "border-blue-900/30" },
            { label: "Node.js", color: "text-blue-300", border: "border-blue-900/30" },
            { label: "Express.js", color: "text-blue-300", border: "border-blue-900/30" },
            { label: "MySQL", color: "text-blue-300", border: "border-blue-900/30" },
        ],
        imageUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuAHUN9eFyQXDXFbI5qkRrMElVfgh_yANh3FZEVXjceur323qPki9fE3v7nGbHPES0k_u1ZZ4W057Dc-1CKfFMYljnzW5iqFTqUT2qsO3KGxUbNYvzsGfQ2FS9vwRpyVK6enxlhMDbZoWZOUivguPQsQUtJwtezXDrzv4KqhGN18FhgYWqyZf5s--oZDLck-R4XGMGE0QkiTIXP31q74lj4UzOJBh67EY_zfQm4yVZsstC-OkN5p8VaRKtYsFKC15K2ZHzOErq7RPfE4",
        imageAlt: "Dashboard interface for FinTech application",
        reversed: false,
        figmaUrl: "https://www.figma.com/proto/SeEgBJFFgjq1FuvBHDUGjo/Proyecto-Muestras?node-id=204-46&starting-point-node-id=204%3A46&t=YrYZOrKzO0q9K7z7-1",
    },
    {
        id: 2,
        title: "SlidesGo",
        description:
            "SlidesGo is a modern UI/UX concept for a pizza delivery mobile application. The project focuses on creating an intuitive ordering experience with AI-powered recommendations, restaurant reservations, personalized offers, and a clean, user-friendly interface that makes discovering and ordering pizza fast and enjoyable.",
        category: "Mobile App",
        tags: [
            { label: "Figma", color: "text-purple-300", border: "border-purple-900/30" },
            { label: "Wireframing", color: "text-purple-300", border: "border-purple-900/30" },
            { label: "Prototyping", color: "text-purple-300", border: "border-purple-900/30" },
        ],
        imageUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBcydgjs0ISgED2YaGdmKbJ5ysqjmu2OjCUkj7ypI6flsITF-i_cLTCyZe8_hMYnnA-z3NAnn2UL8AQmwBq-DM4xiaAC2bsbHccsRk-cS-AUx8OSh-0AzrnGKnUlRBKFifPH8IURQnsITkrkgTYm9B6aOOGh86QovbSluLjcVOoskhzWpXn5tL49rM_Jcq_CqnEWQ7sSCeP0fDkoqwQrDKKzPsn6wo7UHTR_2IFJkGaCWYGVb0Ql8sjzur9WrFn_V3uiNO40N-0Ru_4",
        imageAlt: "SlidesGo mobile application interface showing product grid",
        reversed: true,
        figmaUrl: "https://www.figma.com/proto/6YO5Po2R4ND81FEPZQ0Smd/SlidesGo?node-id=3-89&p=f&t=02vNKNiF0U0YJIbe-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=7%3A330&show-proto-sidebar=1",
    },
    {
        id: 3,
        title: "AuxilioRD",
        description:
            "AuxilioRD is a UI/UX design concept for an emergency response mobile application that helps users report incidents, share their real-time location, receive emergency alerts, and track rescue teams. The project focuses on creating a fast, accessible, and user-centered experience that enhances public safety through intelligent features and intuitive design.",
        category: "Mobile App",
        tags: [
            { label: "Figma", color: "text-green-300", border: "border-green-900/30" },
            { label: "Wireframing", color: "text-green-300", border: "border-green-900/30" },
            { label: "Prototyping", color: "text-green-300", border: "border-green-900/30" },
        ],
        imageUrl: "",
        imageAlt: "AuxilioRD",
        reversed: false,
        figmaUrl: "https://www.figma.com/proto/5Wo2iNSI9AGzQeKzipRvB2/AuxilioRD?node-id=7-4&starting-point-node-id=1%3A3&t=qGOxqApqUo0lAFfV-1",
    },
    {
        id: 4,
        title: "Shine's Creations",
        description:
            "Shine's Creations is a modern e-commerce fashion website designed with a bold Neon Fashion editorial aesthetic. The project combines a sleek shopping experience with vibrant visuals, intuitive navigation, and a stylish interface that highlights clothing collections while delivering a seamless online shopping journey.",
        category: "UI/UX Design",
        tags: [
            { label: "Figma", color: "text-blue-500", border: "border-blue-500/30" },
            { label: "Wireframing", color: "text-blue-500", border: "border-blue-500/30" },
            { label: "React", color: "text-blue-500", border: "border-blue-500/30" },
            { label: "Tailwind CSS", color: "text-blue-500", border: "border-blue-500/30" },
            { label: "Next.js", color: "text-blue-500", border: "border-blue-500/30" },
            { label: "Supabase", color: "text-blue-500", border: "border-blue-500/30" },
        ],
        imageUrl: "",
        imageAlt: "Shine's Creations",
        reversed: true,
        figmaUrl: "https://www.figma.com/proto/Bnc3XDoGyiwQaoovR3RNNj/Untitled?node-id=36-344&starting-point-node-id=36%3A344&t=6fUfCzoCMXuiSsEV-1",
    },
];
