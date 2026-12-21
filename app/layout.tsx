import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Demant Audio | Thoughtful sound for everyday",
  description:
    "Explore hearing care and everyday audio products, thoughtfully selected for better moments.",
};

interface RootLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale?: string }>;
}

export default async function RootLayout({ children, params }: RootLayoutProps) {
  const { locale } = await params;
  return (
    <html lang={locale || "en-MY"}>
      <body>{children}</body>
    </html>
  );
}
