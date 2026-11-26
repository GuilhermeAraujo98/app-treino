import exerciciosJson from "@/data/exercicios.json";
import treinosJson from "@/data/treinos.json";
import type { Exercicio, ItemSalvo, ItemTreino, TreinoPronto } from "./tipos";

/** Só os exercícios com "ativo": true aparecem no app. */
export const exerciciosAtivos: Exercicio[] = (
  exerciciosJson as unknown as Exercicio[]
).filter((exercicio) => exercicio.ativo);

export const treinosProntos: TreinoPronto[] = treinosJson as unknown as TreinoPronto[];

const porId = new Map(exerciciosAtivos.map((exercicio) => [exercicio.id, exercicio] as const));

/** Grupos musculares na ordem em que aparecem na lista (usados nos filtros). */
export const gruposMusculares: string[] = Array.from(
  new Set(exerciciosAtivos.map((exercicio) => exercicio.musculo)),
);

export function buscarExercicio(id: string): Exercicio | undefined {
  return porId.get(id);
}

export function buscarTreinoPronto(id: string): TreinoPronto | undefined {
  return treinosProntos.find((treino) => treino.id === id);
}

export function itensDoTreinoPronto(treino: TreinoPronto): ItemTreino[] {
  const itens: ItemTreino[] = [];
  for (const id of treino.exercicios) {
    const exercicio = porId.get(id);
    if (exercicio) {
      itens.push({ exercicio, series: exercicio.series, repeticoes: exercicio.repeticoes });
    }
  }
  return itens;
}

/** Ignora ids que foram desativados ou apagados depois que a pessoa salvou o treino. */
export function itensDoMeuTreino(salvos: ItemSalvo[]): ItemTreino[] {
  const itens: ItemTreino[] = [];
  for (const salvo of salvos) {
    const exercicio = porId.get(salvo.id);
    if (exercicio) {
      itens.push({ exercicio, series: salvo.series, repeticoes: salvo.repeticoes });
    }
  }
  return itens;
}

export function rotuloRepeticao(exercicio: Exercicio, quantidade = 2): string {
  if (exercicio.unidade === "s") return quantidade === 1 ? "segundo" : "segundos";
  return quantidade === 1 ? "repetição" : "repetições";
}

export function textoSeries(item: ItemTreino): string {
  const series = item.series === 1 ? "série" : "séries";
  return `${item.series} ${series} × ${item.repeticoes} ${rotuloRepeticao(item.exercicio, item.repeticoes)}`;
}

export function textoQuantidade(quantidade: number): string {
  return `${quantidade} ${quantidade === 1 ? "exercício" : "exercícios"}`;
}

/** Tira acentos e maiúsculas para a busca encontrar "triceps" ao digitar "tríceps". */
export function normalizar(texto: string): string {
  return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}
