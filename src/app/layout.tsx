import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "不動産投資 価値観タイプ診断",
  description: "MBTI風の診断であなたの不動産投資スタイルの傾向を把握しましょう。24の質問に答えるだけで、16タイプの中からあなたに合った投資スタイルが見つかります。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
