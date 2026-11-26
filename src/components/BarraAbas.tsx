"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEstado } from "@/lib/estado";
import { IconeCasa, IconeLista, IconePrancheta } from "./Icones";

const abas = [
  { href: "/", rotulo: "Início", Icone: IconeCasa },
  { href: "/biblioteca", rotulo: "Biblioteca", Icone: IconeLista },
  { href: "/meu-treino", rotulo: "Meu treino", Icone: IconePrancheta },
];

export default function BarraAbas() {
  const caminho = usePathname() ?? "";
  const { carregado, nome } = useEstado();

  // Sem nome ainda (primeiro acesso) ou dentro de um treino, a barra não aparece.
  if (!carregado || !nome || caminho.startsWith("/treino/")) return null;

  return (
    <nav className="abas" aria-label="Navegação principal">
      {abas.map(({ href, rotulo, Icone }) => {
        const ativa = caminho === href;
        return (
          <Link
            key={href}
            href={href}
            className={ativa ? "aba aba-ativa" : "aba"}
            aria-current={ativa ? "page" : undefined}
          >
            <Icone />
            {rotulo}
          </Link>
        );
      })}
    </nav>
  );
}
