"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { IconeMais, IconePrancheta, IconeSeta } from "@/components/Icones";
import {
  itensDoMeuTreino,
  itensDoTreinoPronto,
  textoQuantidade,
  treinosProntos,
} from "@/lib/dados";
import { useEstado } from "@/lib/estado";

export default function Inicio() {
  const { carregado, nome, definirNome, nomeTreino, itens } = useEstado();
  const [rascunho, setRascunho] = useState("");

  if (!carregado) return null;

  // Primeiro acesso: pergunta o nome da pessoa.
  if (!nome) {
    const salvar = (evento: FormEvent) => {
      evento.preventDefault();
      const limpo = rascunho.trim();
      if (limpo) definirNome(limpo);
    };

    return (
      <form className="tela tela-boas-vindas" onSubmit={salvar}>
        <img className="logo-oficial" src="/logo-app.svg" alt="Logo oficial do app de treino" />
        <h1 className="titulo titulo-grande">Bem-vindo!</h1>
        <p className="subtitulo">
          Vamos montar seus treinos juntos. Primeiro, como podemos te chamar?
        </p>
        <div className="campo-grupo">
          <label htmlFor="nome" className="rotulo">
            Seu nome
          </label>
          <input
            id="nome"
            className="campo campo-grande"
            value={rascunho}
            onChange={(evento) => setRascunho(evento.target.value)}
            placeholder=""
            maxLength={30}
            autoComplete="given-name"
          />
        </div>
        <button type="submit" className="botao botao-rodape" disabled={!rascunho.trim()}>
          Continuar
        </button>
      </form>
    );
  }

  const quantidadeMeuTreino = itensDoMeuTreino(itens).length;

  return (
    <div className="tela">
      <header className="cabecalho">
        <h1 className="titulo">Olá, {nome}!</h1>
        <p className="subtitulo">Vamos treinar? Escolha um treino pronto ou monte o seu.</p>
      </header>

      <h2 className="secao">Treinos prontos</h2>
      <div className="lista">
        {treinosProntos.map((treino) => (
          <Link key={treino.id} href={`/treino/${treino.id}`} className="cartao">
            <span className="selo selo-imagem">
              <img
                src={treino.id === "c" ? "/image.png" : `/treino-${treino.id}-logo.png`}
                alt={`Treino ${treino.letra}`}
              />
            </span>
            <span className="cartao-texto">
              <strong>{treino.titulo}</strong>
              <span>
                {textoQuantidade(itensDoTreinoPronto(treino).length)} · {treino.duracao}
              </span>
            </span>
            <IconeSeta />
          </Link>
        ))}
      </div>

      <h2 className="secao">Do seu jeito</h2>
      <div className="lista">
        {quantidadeMeuTreino > 0 && (
          <Link href="/treino/meu" className="cartao">
            <span className="selo selo-claro">
              <IconePrancheta tamanho={28} />
            </span>
            <span className="cartao-texto">
              <strong>{nomeTreino.trim() || "Meu treino"}</strong>
              <span>{textoQuantidade(quantidadeMeuTreino)} · montado por você</span>
            </span>
            <IconeSeta />
          </Link>
        )}
        <Link href="/biblioteca" className="cartao cartao-tracejado">
          <span className="selo selo-claro">
            <IconeMais tamanho={28} />
          </span>
          <span className="cartao-texto">
            <strong>Montar meu treino</strong>
            <span>Escolha os exercícios que você quer fazer</span>
          </span>
        </Link>
      </div>

      <button type="button" className="link-discreto" onClick={() => definirNome("")}>
        Não é {nome}? Trocar nome
      </button>
    </div>
  );
}
