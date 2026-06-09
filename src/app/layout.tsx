import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GlangLab",
  description: "글을 가지고 노는 문해력 실험실",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}