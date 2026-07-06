import type { Metadata } from "next";
import "./globals.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: "Любимчик — уютный зоомагазин",
  description:
    "Современный адаптивный сайт зоомагазина «Любимчик»: товары, преимущества, отзывы и контакты.",
  icons: {
    icon: `${basePath}/favicon.png`,
    apple: `${basePath}/favicon.png`
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
