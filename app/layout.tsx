import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Карта переезда",
  description: "Приложение-помощник для переезда в другой город",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
