import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const publicBaseUrl = "https://caiquebecker75.github.io/trade-360-multimarcas";

export const metadata: Metadata = {
  metadataBase: new URL(`${publicBaseUrl}/`),
  title: "Lab2Win — Plataforma Multimarcas de Trade Marketing",
  description:
    "A plataforma que conecta estratégia, investimento, execução, resultado e aprendizagem em operações multimarcas de Trade Marketing.",
  icons: {
    icon: `${publicBaseUrl}/favicon.svg`,
    shortcut: `${publicBaseUrl}/favicon.svg`,
  },
  openGraph: {
    title: "Lab2Win — Plataforma Multimarcas de Trade Marketing",
    description:
      "A plataforma que conecta estratégia, investimento, execução, resultado e aprendizagem em operações multimarcas de Trade Marketing.",
    type: "website",
    url: `${publicBaseUrl}/`,
    images: [{ url: `${publicBaseUrl}/og-lab2win.png`, width: 1536, height: 910 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lab2Win — Plataforma Multimarcas de Trade Marketing",
    description:
      "A plataforma que conecta estratégia, investimento, execução, resultado e aprendizagem em operações multimarcas de Trade Marketing.",
    images: [`${publicBaseUrl}/og-lab2win.png`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body>
    </html>
  );
}
