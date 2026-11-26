import { useMemo } from "react";
import { buscarTreinoPronto, itensDoMeuTreino, itensDoTreinoPronto } from "./dados";
import { useEstado } from "./estado";
import type { ItemTreino } from "./tipos";

export type TreinoResolvido = {
  carregado: boolean;
  existe: boolean;
  etiqueta: string;
  titulo: string;
  itens: ItemTreino[];
};

/**
 * Devolve um treino pelo id da rota.
 * "a", "b", "c"... são os treinos prontos (src/data/treinos.json);
 * "meu" é o treino montado pela pessoa.
 */
export function useTreino(id: string): TreinoResolvido {
  const { carregado, nomeTreino, itens } = useEstado();

  return useMemo<TreinoResolvido>(() => {
    if (id === "meu") {
      return {
        carregado,
        existe: true,
        etiqueta: "Meu treino",
        titulo: nomeTreino.trim() || "Meu treino",
        itens: itensDoMeuTreino(itens),
      };
    }

    const pronto = buscarTreinoPronto(id);
    if (!pronto) {
      return { carregado, existe: false, etiqueta: "", titulo: "", itens: [] };
    }

    return {
      carregado,
      existe: true,
      etiqueta: `Treino ${pronto.letra}`,
      titulo: pronto.titulo,
      itens: itensDoTreinoPronto(pronto),
    };
  }, [id, carregado, nomeTreino, itens]);
}
