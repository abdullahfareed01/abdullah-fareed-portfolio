import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", weight: ["400", "500", "600", "700"] });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", weight: ["400", "500", "700"] });

export const metadata: Metadata = {
  title: "Abdullah Fareed — AI Engineer & Software Developer",
  icons: { icon: "/favicon.svg" },
  description:
    "Abdullah Fareed is an AI Engineer and Software Developer in Karachi building LLM-powered applications and autonomous agents, from tool calling to deployed products.",
  openGraph: {
    title: "Abdullah Fareed — AI Engineer & Software Developer",
    description: "LLM applications, autonomous agents and deployed AI products.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
