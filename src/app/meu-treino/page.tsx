"use client";

import Link from "next/link";
import GifExercicio from "@/components/GifExercicio";
import { IconeLixeira, IconeMais, IconeMenos } from "@/components/Icones";
import { itensDoMeuTreino, rotuloRepeticao } from "@/lib/dados";
import { useEstado } from "@/lib/estado";

type AjusteProps = {
  rotulo: string;
  valor: number;
  nomeExercicio: string;
  aoMudar: (direcao: 1 | -1) => void;
};

function Ajuste({ rotulo, valor, nomeExercicio, aoMudar }: AjusteProps) {
  return (
    <div className="ajuste">
      <span className="rotulo">{rotulo}</span>
      <div className="ajuste-controles">
        <button
          type="button"
          className="botao-redondo botao-redondo-neutro"
          aria-label={`Diminuir ${rotulo.toLowerCase()} de ${nomeExercicio}`}
          onClick={() => aoMudar(-1)}
        >
          <IconeMenos tamanho={20} />
        </button>
        <output className="ajuste-valor" aria-live="polite">
          {valor}
        </output>
        <button
          type="button"
          className="botao-redondo botao-redondo-neutro"
          aria-label={`Aumentar ${rotulo.toLowerCase()} de ${nomeExercicio}`}
          onClick={() => aoMudar(1)}
        >
          <IconeMais tamanho={20} />
        </button>
      </div>
    </div>
  );
}

export default function MeuTreino() {
  const { carregado, nomeTreino, definirNomeTreino, itens, remover, alterar } = useEstado();

  if (!carregado) return null;

  const lista = itensDoMeuTreino(itens);

  return (
    <div className="tela">
      <header className="cabecalho">
        <h1 className="titulo">Meu treino</h1>
        <p className="subtitulo">Ajuste séries e repetições do seu jeito.</p>
      </header>

      <div className="campo-grupo">
        <label htmlFor="nome-treino" className="rotulo">
          Nome do treino
        </label>
        <input
          id="nome-treino"
          className="campo"
          value={nomeTreino}
          maxLength={40}
          onChange={(evento) => definirNomeTreino(evento.target.value)}
        />
        <span className="ajuda">Salvo automaticamente neste aparelho.</span>
      </div>

      {lista.length === 0 ? (
        <div className="vazio">
          <p>Seu treino ainda está vazio.</p>
          <p>Escolha os exercícios que você quer fazer na biblioteca.</p>
        </div>
      ) : (
        <div className="lista">
          {lista.map((item) => (
            <div key={item.exercicio.id} className="cartao cartao-meu">
              <div className="cartao-meu-topo">
                <GifExercicio exercicio={item.exercicio} />
                <span className="cartao-texto">
                  <strong>{item.exercicio.nome}</strong>
                  <span>{item.exercicio.musculo}</span>
                </span>
                <button
                  type="button"
                  className="botao-redondo botao-redondo-suave"
                  aria-label={`Remover ${item.exercicio.nome} do meu treino`}
                  onClick={() => remover(item.exercicio.id)}
                >
                  <IconeLixeira tamanho={22} />
                </button>
              </div>
              <div className="ajustes">
                <Ajuste
                  rotulo="Séries"
                  valor={item.series}
                  nomeExercicio={item.exercicio.nome}
                  aoMudar={(direcao) => alterar(item.exercicio.id, "series", direcao)}
                />
                <Ajuste
                  rotulo={item.exercicio.unidade === "s" ? "Segundos" : "Repetições"}
                  valor={item.repeticoes}
                  nomeExercicio={item.exercicio.nome}
                  aoMudar={(direcao) => alterar(item.exercicio.id, "repeticoes", direcao)}
                />
              </div>
              <span className="sr-only">
                {item.series} séries de {item.repeticoes}{" "}
                {rotuloRepeticao(item.exercicio, item.repeticoes)}
              </span>
            </div>
          ))}
        </div>
      )}

      <Link href="/biblioteca" className="botao-tracejado">
        <IconeMais tamanho={20} />
        {lista.length > 0 ? "Adicionar mais exercícios" : "Escolher exercícios"}
      </Link>

      {lista.length > 0 && (
        <Link href="/treino/meu" className="botao botao-rodape">
          Começar treino
        </Link>
      )}
    </div>
  );
}
