import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Dhanush | AI & Data Science",
    template: "%s | Dhanush",
  },
  description: "Portfolio of Dhanush — Data Science and Engineering student at IIT Madras, building machine learning systems, LLM applications, AI agents and backend software.",
  keywords: ["Dhanush", "AI Engineer", "Data Science", "Machine Learning", "LLM", "RAG", "AI Agents", "Python", "FastAPI", "IIT Madras"],
  authors: [{ name: "Dhanush" }],
  creator: "Dhanush",
  openGraph: {
    title: "Dhanush | AI & Data Science",
    description: "Machine learning, LLM applications and practical AI engineering projects.",
    siteName: "Dhanush Portfolio",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Dhanush | AI & Data Science",
    description: "Machine learning, LLM applications and practical AI engineering projects.",
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#fafafa] text-gray-900`}>
        {children}
      </body>
    </html>
  );
}