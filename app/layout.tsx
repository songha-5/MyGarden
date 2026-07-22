import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "My Garden",
  description: "반려식물의 급수 사이클과, 일지를 기록하는 웹사이트",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full">
      <body className="h-full">{children}</body>
    </html>
  );
}
