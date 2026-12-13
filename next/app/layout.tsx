import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "./provider";
import { LanguageProvider } from "@/components/LanguageProvider";

export const metadata: Metadata = {
  title:
    "Kaynnan Bardauil Lemes · NEXUS SOLUTIONS | Full Stack & Odoo Engineer",
  description:
    "Arquitetura de software, plataformas SaaS, automações e Odoo ERP em produção. Software engineering, SaaS platforms, automation and production Odoo ERP by NEXUS SOLUTIONS.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.svg" sizes="any" />
      </head>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
