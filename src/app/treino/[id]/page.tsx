"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import GifExercicio from "@/components/GifExercicio";
import { IconeSeta, IconeVoltar } from "@/components/Icones";
import { textoSeries } from "@/lib/dados";
import { useTreino } from "@/lib/useTreino";

export default function PaginaTreino() {
  const { id } = useParams<{ id: string }>();
  const treino = useTreino(id);

  if (!treino.carregado) return null;

  return (
    <div className="tela tela-com-topo">
      <Link href="/" className="botao-icone" aria-label="Voltar para o início">
        <IconeVoltar />
      </Link>

      {!treino.existe ? (
        <>
          <h1 className="titulo">Treino não encontrado</h1>
          <Link href="/" className="botao">
            Voltar ao início
          </Link>
        </>
      ) : treino.itens.length === 0 ? (
        <>
          <h1 className="titulo">{treino.titulo}</h1>
          <div className="vazio">
            <p>Seu treino ainda está vazio.</p>
            <p>Escolha os exercícios que você quer fazer na biblioteca.</p>
          </div>
          <Link href="/biblioteca" className="botao botao-rodape">
            Escolher exercícios
          </Link>
        </>
      ) : (
        <>
          <header className="cabecalho">
            <span className="etiqueta-texto">{treino.etiqueta}</span>
            <h1 className="titulo">{treino.titulo}</h1>
            <p className="subtitulo">Toque em um exercício para ver como fazer.</p>
          </header>

          <div className="lista">
            {treino.itens.map((item, indice) => (
              <Link
                key={item.exercicio.id}
                href={`/treino/${id}/${indice}`}
                className="cartao cartao-exercicio"
              >
                <GifExercicio exercicio={item.exercicio} />
                <span className="cartao-texto">
                  <strong>{item.exercicio.nome}</strong>
                  <span>{textoSeries(item)}</span>
                </span>
                <IconeSeta />
              </Link>
            ))}
          </div>

          <Link href={`/treino/${id}/0`} className="botao botao-rodape">
            Começar treino
          </Link>
        </>
      )}
    </div>
  );
}
