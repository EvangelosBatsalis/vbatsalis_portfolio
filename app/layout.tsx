import type { Metadata } from "next";
import { Commissioner, JetBrains_Mono } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import "./globals.css";

// Both fonts include Greek, which the study pages and guides need.
const commissioner = Commissioner({
  subsets: ["latin", "greek"],
  variable: "--font-commissioner",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "greek"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: "Evangelos Batsalis | Systems Administrator & DevOps",
  description:
    "Portfolio of Evangelos Batsalis. I design, harden, and automate IT infrastructure.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${commissioner.variable} ${jetbrainsMono.variable} dark scroll-smooth`}
    >
      <body
        className="bg-ink text-body font-sans antialiased selection:bg-accent selection:text-ink"
        suppressHydrationWarning
      >
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
