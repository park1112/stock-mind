import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Toaster } from "sonner";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "StockMind - AI 기반 실시간 주식 분석 플랫폼",
    template: "%s | StockMind"
  },
  description: "AI 기술을 활용한 실시간 주식 분석, 스마트 포트폴리오 관리, 개인화된 투자 인사이트를 제공하는 차세대 투자 플랫폼입니다.",
  keywords: [
    "주식 분석", "AI 투자", "실시간 주가", "포트폴리오 관리", 
    "투자 추천", "기술적 분석", "NASDAQ", "주식 차트",
    "투자 알림", "스마트 투자", "주식 시장", "금융 기술"
  ],
  authors: [{ name: "StockMind Team", url: "https://stockmind.ai" }],
  creator: "StockMind",
  publisher: "StockMind Inc.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: "StockMind - AI 기반 실시간 주식 분석 플랫폼",
    description: "AI 기술을 활용한 실시간 주식 분석과 개인화된 투자 인사이트",
    type: "website",
    locale: "ko_KR",
    url: "https://stockmind.ai",
    siteName: "StockMind",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "StockMind - AI 기반 주식 분석 플랫폼",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "StockMind - AI 기반 실시간 주식 분석",
    description: "AI 기술로 더 스마트한 투자 결정을 내리세요",
    creator: "@stockmind_ai",
    images: ["/images/twitter-image.png"],
  },
  verification: {
    google: "google-site-verification-code",
    yandex: "yandex-verification-code",
  },
  alternates: {
    canonical: "https://stockmind.ai",
    languages: {
      'ko-KR': 'https://stockmind.ai/ko',
      'en-US': 'https://stockmind.ai/en',
    },
  },
  category: "finance",
  classification: "Investment Technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster 
            position="top-right" 
            richColors 
            theme="dark"
            toastOptions={{
              style: {
                background: 'rgb(17 24 39)',
                color: 'rgb(243 244 246)',
                border: '1px solid rgb(55 65 81)',
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}