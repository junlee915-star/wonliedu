import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AITutor from "@/components/AITutor";

// ... (imports remain)
export const metadata: Metadata = {
  title: "WonliEdu - 신뢰와 평화의 원리 교육 플랫폼",
  description: "WonliEdu는 원리강론, 통일사상, 참부모론 등 깊이 있는 교육 콘텐츠를 제공하는 온라인 플랫폼입니다. Deep Blue와 Gold의 조화로운 디자인으로 신뢰와 평화를 전합니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col font-sans`}
      >
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <AITutor />
        <Footer />
      </body>
    </html>
  );
}
