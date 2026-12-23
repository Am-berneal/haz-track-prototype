import type { Metadata } from "next";
import "./globals.css";
<<<<<<< HEAD
import { LanguageProvider } from "@/lib/i18n/LanguageContext";

export const metadata: Metadata = {
  title: "Haz-Track — Hazard Accountability Tracker",
  description:
    "A pre-crash hazard reporting prototype that makes agency closures publicly, cumulatively verifiable.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col text-neutral-900 font-sans bg-page">
        <div className="brand-stripe" />
        <LanguageProvider>{children}</LanguageProvider>
=======

export const metadata: Metadata = {
  title: "SakhiScore — Community Banking",
  description:
    "Fair credit scores for women's self-help groups in rural India, explained in your own language.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Andika:wght@400;700&family=Capriola&family=Source+Code+Pro:wght@600&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
          rel="stylesheet"
        />
      </head>
      <body className="bg-light-surface text-light-on-surface font-body antialiased">
        {children}
>>>>>>> e7fc8a23b4f9b31916e70e6a42439f233a9c7af6
      </body>
    </html>
  );
}
