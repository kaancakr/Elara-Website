import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Elara | El Yapımı Toka Koleksiyonu",
  description: "Elara'nın el yapımı toka koleksiyonunu keşfedin.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className="antialiased">{children}</body>
    </html>
  );
}
