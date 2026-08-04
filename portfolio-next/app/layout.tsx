import type { Metadata } from "next";
import { Inter, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "900"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DevPortfolio — Junior Frontend Developer & UI/UX Designer",
  description:
    "Portfolio of a Junior Frontend Developer & UI/UX Designer crafting high-performance web experiences with a Silicon Valley aesthetic. React, Next.js, TypeScript, Tailwind CSS.",
  openGraph: {
    title: "DevPortfolio — Junior Frontend Developer & UI/UX Designer",
    description:
      "Crafting high-performance web experiences with a Silicon Valley aesthetic.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("dark", "font-sans", geist.variable)}>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${inter.variable} bg-[#050505] text-slate-100 font-sans antialiased overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
