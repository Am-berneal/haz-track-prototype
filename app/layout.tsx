import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";
import { NavBar } from "@/components/NavBar";
import { PageTransition } from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "Haz-Track — Hazard Accountability Tracker",
  description:
    "A pre-crash hazard reporting prototype that makes agency closures publicly, cumulatively verifiable.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col text-neutral-900 font-sans bg-page overflow-x-hidden">
        <div className="brand-stripe" />
        <LanguageProvider>
          <NavBar />
          <PageTransition>{children}</PageTransition>
        </LanguageProvider>
      </body>
    </html>
  );
}
