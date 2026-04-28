import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Coopstar Express | Moto Frete e Delivery em São Paulo",
  description:
    "Há mais de 9 anos levando sua entrega com agilidade e segurança. Moto frete, delivery e serviços logísticos em São Paulo e Grande SP. Funcionamos 24h, 7 dias por semana.",
  keywords: [
    "moto frete SP",
    "delivery São Paulo",
    "entrega rápida",
    "coleta e entrega",
    "logística SP",
    "Coopstar Express",
    "Moema",
  ],
  authors: [{ name: "Coopstar Express" }],
  openGraph: {
    title: "Coopstar Express | Moto Frete e Delivery em São Paulo",
    description:
      "Agilidade e segurança nas entregas há mais de 9 anos. SP Capital e Grande SP, 24h por dia.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
