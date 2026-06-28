import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import BottomNavbar from "@/components/layout/BottomNavbar";
import { dict } from "@/lib/i18n/config";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${dict.app.name} — ${dict.app.tagline}`,
  description: dict.home.heroSubtitle,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} h-full`}>
      <body className="min-h-full bg-bg text-fg">
        {/*
          Page content. Bottom padding clears the fixed mobile nav; left
          padding on desktop clears the slim fixed sidebar.
        */}
        <div className="md:pl-24">
          <div className="mx-auto flex min-h-dvh w-full max-w-5xl flex-col pb-24 md:pb-0">
            {children}
          </div>
        </div>
        <BottomNavbar />
      </body>
    </html>
  );
}
