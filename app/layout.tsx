import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Navbar } from "@/components/layout/navbar";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--inter" });
const display = Space_Grotesk({ subsets: ["latin"], variable: "--space-grotesk" });

export const metadata: Metadata = {
  title: "Param Tankariya | Full-Stack Developer",
  description: "Personal portfolio of Param Tankariya, showcasing software development skills, projects and digital experiences.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${display.variable} antialiased`}>
      <body className="min-h-dvh bg-background font-sans text-body"><ThemeProvider><Navbar />{children}</ThemeProvider></body>
    </html>
  );
}
