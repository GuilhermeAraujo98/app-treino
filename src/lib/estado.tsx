"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { buscarExercicio } from "./dados";
import type { ItemSalvo } from "./tipos";

/**
 * Tudo o que é da pessoa (nome e "Meu treino") fica salvo no próprio aparelho,
 * no localStorage do navegador. Nada vai para a nuvem.
 */
type Salvo = {
  nome: string;
  nomeTreino: string;
  itens: ItemSalvo[];
};

type Contexto = Salvo & {
  carregado: boolean;
  definirNome: (nome: string) => void;
  definirNomeTreino: (nome: string) => void;
  adicionar: (id: string) => void;
  remover: (id: string) => void;
  alterar: (id: string, campo: "series" | "repeticoes", direcao: 1 | -1) => void;
};

const CHAVE = "app-treino:v1";
const INICIAL: Salvo = { nome: "", nomeTreino: "Meu treino", itens: [] };

const EstadoContexto = createContext<Contexto | null>(null);

function limitar(valor: number, minimo: number, maximo: number): number {
  return Math.min(maximo, Math.max(minimo, valor));
}

function lerSalvo(): Salvo {
  try {
    const bruto = window.localStorage.getItem(CHAVE);
    if (!bruto) return INICIAL;
    const lido = JSON.parse(bruto) as Partial<Salvo>;
    const itens = Array.isArray(lido.itens)
      ? lido.itens.filter(
          (item) =>
            !!item &&
            typeof item.id === "string" &&
            Number.isFinite(item.series) &&
            Number.isFinite(item.repeticoes),
        )
      : [];
    return {
      nome: typeof lido.nome === "string" ? lido.nome : "",
      nomeTreino: typeof lido.nomeTreino === "string" ? lido.nomeTreino : INICIAL.nomeTreino,
      itens,
    };
  } catch {
    return INICIAL;
  }
}

export function EstadoProvider({ children }: { children: ReactNode }) {
  const [salvo, setSalvo] = useState<Salvo>(INICIAL);
  const [carregado, setCarregado] = useState(false);

  // Lê o que estava salvo assim que o app abre no navegador.
  useEffect(() => {
    setSalvo(lerSalvo());
    setCarregado(true);
  }, []);

  // Grava a cada mudança (só depois de ler, para não apagar o que já existia).
  useEffect(() => {
    if (!carregado) return;
    try {
      window.localStorage.setItem(CHAVE, JSON.stringify(salvo));
    } catch {
      // Sem armazenamento disponível (ex.: aba anônima): o app segue funcionando, só não guarda.
    }
  }, [salvo, carregado]);

  const definirNome = useCallback((nome: string) => {
    setSalvo((anterior) => ({ ...anterior, nome: nome.trim() }));
  }, []);

  const definirNomeTreino = useCallback((nome: string) => {
    setSalvo((anterior) => ({ ...anterior, nomeTreino: nome }));
  }, []);

  const adicionar = useCallback((id: string) => {
    const exercicio = buscarExercicio(id);
    if (!exercicio) return;
    setSalvo((anterior) => {
      if (anterior.itens.some((item) => item.id === id)) return anterior;
      return {
        ...anterior,
        itens: [
          ...anterior.itens,
          { id, series: exercicio.series, repeticoes: exercicio.repeticoes },
        ],
      };
    });
  }, []);

  const remover = useCallback((id: string) => {
    setSalvo((anterior) => ({
      ...anterior,
      itens: anterior.itens.filter((item) => item.id !== id),
    }));
  }, []);

  const alterar = useCallback((id: string, campo: "series" | "repeticoes", direcao: 1 | -1) => {
    setSalvo((anterior) => ({
      ...anterior,
      itens: anterior.itens.map((item) => {
        if (item.id !== id) return item;
        const emSegundos = campo === "repeticoes" && buscarExercicio(id)?.unidade === "s";
        const passo = emSegundos ? 5 : 1;
        const maximo = campo === "series" ? 10 : emSegundos ? 300 : 100;
        const novo = limitar(item[campo] + direcao * passo, 1, maximo);
        return campo === "series" ? { ...item, series: novo } : { ...item, repeticoes: novo };
      }),
    }));
  }, []);

  const valor = useMemo<Contexto>(
    () => ({
      ...salvo,
      carregado,
      definirNome,
      definirNomeTreino,
      adicionar,
      remover,
      alterar,
    }),
    [salvo, carregado, definirNome, definirNomeTreino, adicionar, remover, alterar],
  );

  return <EstadoContexto.Provider value={valor}>{children}</EstadoContexto.Provider>;
}

export function useEstado(): Contexto {
  const contexto = useContext(EstadoContexto);
  if (!contexto) {
    throw new Error("useEstado precisa ser usado dentro de EstadoProvider");
  }
  return contexto;
}
