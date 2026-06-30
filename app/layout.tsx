import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Canteen Metaverse",
  description: "A 2D company canteen metaverse MVP"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
