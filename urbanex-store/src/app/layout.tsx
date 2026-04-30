import type { Metadata } from "next";
import { Manrope, Syne } from "next/font/google";
import AppShell from "@/components/AppShell";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Urbanex | Luxury Watches & Premium Sneakers",
  description: "Modern luxury ecommerce for precision watches and elevated sneakers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning className={`${manrope.variable} ${syne.variable} bg-[var(--background)] antialiased`}>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
