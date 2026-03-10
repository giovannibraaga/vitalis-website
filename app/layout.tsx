import type { Metadata } from "next";
import { Nunito_Sans, Sora } from "next/font/google";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

const nunitoSans = Nunito_Sans({
  variable: "--font-nunito",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vitalis | Organização Inteligente de Medicamentos",
  description:
    "Landing page da Vitalis para pacientes, cuidadores e familiares organizarem medicamentos com simplicidade e segurança.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${sora.variable} ${nunitoSans.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
