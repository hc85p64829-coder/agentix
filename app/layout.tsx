import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Agentix — The AI agent marketplace", description: "Deploy the world's best AI agents to do your best work." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html> }
