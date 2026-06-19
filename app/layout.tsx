import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Using Inter as standard modern font
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Faathir.ai",
  description: "A next-generation neural interface for deep reasoning.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={cn(inter.variable, "antialiased min-h-screen bg-background text-foreground font-sans")}>
        {children}
      </body>
    </html>
  );
}
