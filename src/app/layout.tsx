import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, Space_Grotesk } from "next/font/google";
import BarraAbas from "@/components/BarraAbas";
import { EstadoProvider } from "@/lib/estado";
import "./globals.css";

const corpo = Inter({ subsets: ["latin"], variable: "--fonte-corpo", display: "swap" });
const titulos = Space_Grotesk({ subsets: ["latin"], variable: "--fonte-titulo", display: "swap" });

export const metadata: Metadata = {
  title: "App de Treino",
  description: "Treinos simples e com demonstração em GIF para quem está começando na academia.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={`${corpo.variable} ${titulos.variable}`}>
      <body>
        <EstadoProvider>
          <div className="app">
            <main className="principal">{children}</main>
            <BarraAbas />
          </div>
        </EstadoProvider>
      </body>
    </html>
  );
}
