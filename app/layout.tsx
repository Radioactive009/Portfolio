import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Navigation from "@/components/Navigation";
import GlobalBackground from "@/components/GlobalBackground";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kislay Kumar — AI & Software Engineer",
  description:
    "AI & Software Engineer specializing in Generative AI applications, RAG pipelines, and multi-agent systems. Final-year B.Tech Computer Science student at BML Munjal University.",
  keywords: [
    "AI & Software Engineer",
    "Generative AI",
    "RAG",
    "LangChain",
    "LangGraph",
    "FAISS",
    "pgvector",
    "Multi-Agent",
    "LLM",
    "Kislay Kumar",
    "Python",
    "FastAPI",
  ],
  authors: [{ name: "Kislay Kumar" }],
  openGraph: {
    title: "Kislay Kumar — AI & Software Engineer",
    description:
      "Building Generative AI applications, RAG pipelines, and multi-agent systems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} scroll-smooth`}
    >
      <body className="bg-transparent text-white antialiased">
        <GlobalBackground />
        <SmoothScroll>
          <Navigation />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
