import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Abdlmumen Mohamed | Flutter Developer & Product Builder",
  description: "Portfolio of Abdlmumen Mohamed, an early-career Flutter Developer building real-world mobile products.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} dark antialiased h-full`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col text-zinc-50 font-sans relative">
        {children}
      </body>
    </html>
  );
}
