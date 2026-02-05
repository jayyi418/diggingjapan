import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Providers from "@/components/Providers";

export const metadata: Metadata = {
  title: "디깅재팬 | 일본 직구 쇼핑몰",
  description: "일본의 모든 것을 빠르고 안전하게! 패션, 의류, 생활용품 일본 직구 전문 쇼핑몰",
  keywords: ["일본 직구", "일본 패션", "일본 쇼핑", "디깅재팬", "Digging Japan"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css"
        />
      </head>
      <body className="antialiased min-h-screen flex flex-col">
        <Script
          src="https://js.tosspayments.com/v2/standard"
          strategy="afterInteractive"
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
