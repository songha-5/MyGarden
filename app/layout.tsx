import type { Metadata } from "next";
import "./globals.css";
import Modal from "./_components/modal/Modal";
import Header from "./_components/header/Header";
import Navigation from "./_components/navigation/Navigation";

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
      <body className="h-full">
        <div className="flex h-full md:flex-row flex-col">
          <Navigation />
          <div className="flex flex-col flex-1">
            <Header title="My Collections" subTitle="Hello, Plant Lover 👋" subTitlePC="나의 사랑스러운 반려식물들을 관리하세요."/>
            {children}
          </div>
        </div>
        <Modal />
      </body>
    </html>
  );
}
