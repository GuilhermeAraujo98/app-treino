"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import GifExercicio from "@/components/GifExercicio";
import { IconeVoltar } from "@/components/Icones";
import { rotuloRepeticao } from "@/lib/dados";
import { useTreino } from "@/lib/useTreino";

export default function PaginaExercicio() {
  const { id, indice: indiceBruto } = useParams<{ id: string; indice: string }>();
  const treino = useTreino(id);

  if (!treino.carregado) return null;

  const indice = Number(indiceBruto);
  const item = Number.isInteger(indice) ? treino.itens[indice] : undefined;

  if (!treino.existe || !item) {
    return (
      <div className="tela tela-com-topo">
        <Link href={`/treino/${id}`} className="botao-icone" aria-label="Voltar">
          <IconeVoltar />
        </Link>
        <h1 className="titulo">Exercício não encontrado</h1>
        <Link href="/" className="botao">
          Voltar ao início
        </Link>
      </div>
    );
  }

  const { exercicio } = item;
  const total = treino.itens.length;
  const ultimo = indice === total - 1;

  return (
    <div className="tela tela-com-topo tela-exercicio">
      <div className="topo-exercicio">
        <Link
          href={`/treino/${id}`}
          className="botao-icone"
          aria-label="Voltar para a lista do treino"
        >
          <IconeVoltar />
        </Link>
        <span className="contagem">
          Exercício {indice + 1} de {total}
        </span>
      </div>

      <div
        className="progresso"
        role="progressbar"
        aria-label="Progresso do treino"
        aria-valuemin={1}
        aria-valuemax={total}
        aria-valuenow={indice + 1}
      >
        {treino.itens.map((_, posicao) => (
          <span key={posicao} className={posicao <= indice ? "passo passo-feito" : "passo"} />
        ))}
      </div>

      <GifExercicio key={exercicio.id} exercicio={exercicio} tamanho="grande" />

      <div className="bloco-titulo">
        <span className="etiqueta">{exercicio.musculo}</span>
        <h1 className="titulo">{exercicio.nome}</h1>
      </div>

      <div className="contadores">
        <div className="contador">
          <strong>{item.series}</strong>
          <span>{item.series === 1 ? "série" : "séries"}</span>
        </div>
        <div className="contador">
          <strong>{item.repeticoes}</strong>
          <span>{rotuloRepeticao(exercicio, item.repeticoes)}</span>
        </div>
      </div>

      <div className="dica">
        <strong>Dica de execução</strong>
        <p>{exercicio.dica}</p>
      </div>

      <Link href={ultimo ? "/" : `/treino/${id}/${indice + 1}`} className="botao botao-rodape">
        {ultimo ? "Finalizar treino" : "Próximo exercício"}
      </Link>
    </div>
  );
}
