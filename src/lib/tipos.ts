export type Exercicio = {
  /** Identificador único: só letras minúsculas, números e hífen. Também é o nome do arquivo do GIF. */
  id: string;
  nome: string;
  musculo: string;
  series: number;
  /** Repetições, ou segundos quando `unidade` for "s" (ex.: prancha). */
  repeticoes: number;
  unidade?: "s";
  dica: string;
  /** Caminho do GIF dentro da pasta public, ex.: /gifs/agachamento-livre.gif */
  gif: string;
  /** false esconde o exercício da biblioteca e dos treinos sem apagá-lo. */
  ativo: boolean;
};

export type TreinoPronto = {
  id: string;
  letra: string;
  titulo: string;
  duracao: string;
  /** Lista de ids de exercícios, na ordem em que aparecem no treino. */
  exercicios: string[];
};

/** Item do "Meu treino" como é guardado no aparelho da pessoa. */
export type ItemSalvo = {
  id: string;
  series: number;
  repeticoes: number;
};

/** Exercício já combinado com as séries e repetições do treino. */
export type ItemTreino = {
  exercicio: Exercicio;
  series: number;
  repeticoes: number;
};
