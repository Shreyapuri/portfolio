import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";

import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shreya-puri.vercel.app"),
  title: "Shreya Puri | Data Analytics Engineer and AI Engineer",
  description:
    "Portfolio of Shreya Puri, a Data Analytics Engineer transitioning into AI Engineering, building manufacturing analytics, machine learning, computer vision, GenAI, and agentic AI solutions.",
  keywords: [
    "Shreya Puri",
    "Data Analytics Engineer",
    "AI Engineer",
    "Manufacturing Analytics",
    "AWS Data Engineering",
    "Generative AI",
    "Agentic AI",
    "Computer Vision",
  ],
  authors: [{ name: "Shreya Puri" }],
  creator: "Shreya Puri",
  openGraph: {
    title: "Shreya Puri | Data Analytics Engineer and AI Engineer",
    description:
      "AI-powered and data-driven solutions for manufacturing, analytics, and business automation.",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
