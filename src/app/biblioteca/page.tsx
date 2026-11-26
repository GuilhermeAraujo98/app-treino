"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import GifExercicio from "@/components/GifExercicio";
import { IconeBusca, IconeCheck, IconeMais } from "@/components/Icones";
import {
  exerciciosAtivos,
  gruposMusculares,
  itensDoMeuTreino,
  normalizar,
  textoQuantidade,
} from "@/lib/dados";
import { useEstado } from "@/lib/estado";

export default function Biblioteca() {
  const { carregado, itens, adicionar, remover } = useEstado();
  const [busca, setBusca] = useState("");
  const [grupo, setGrupo] = useState("Todos");

  const visiveis = useMemo(() => {
    const termo = normalizar(busca.trim());
    return exerciciosAtivos.filter(
      (exercicio) =>
        (grupo === "Todos" || exercicio.musculo === grupo) &&
        (!termo || normalizar(`${exercicio.nome} ${exercicio.musculo}`).includes(termo)),
    );
  }, [busca, grupo]);

  if (!carregado) return null;

  const selecionados = new Set(itens.map((item) => item.id));
  const total = itensDoMeuTreino(itens).length;

  return (
    <div className="tela">
      <header className="cabecalho">
        <h1 className="titulo">Biblioteca de exercícios</h1>
        <p className="subtitulo">Toque em + para adicionar ao seu treino.</p>
      </header>

      <label className="busca">
        <IconeBusca tamanho={22} />
        <input
          type="search"
          aria-label="Buscar exercício"
          placeholder="Buscar exercício"
          value={busca}
          onChange={(evento) => setBusca(evento.target.value)}
        />
      </label>

      <div className="chips" role="group" aria-label="Filtrar por músculo">
        {["Todos", ...gruposMusculares].map((nome) => (
          <button
            key={nome}
            type="button"
            className={nome === grupo ? "chip chip-ativo" : "chip"}
            aria-pressed={nome === grupo}
            onClick={() => setGrupo(nome)}
          >
            {nome}
          </button>
        ))}
      </div>

      {visiveis.length === 0 ? (
        <div className="vazio">
          <p>Nenhum exercício encontrado.</p>
        </div>
      ) : (
        <div className="lista">
          {visiveis.map((exercicio) => {
            const adicionado = selecionados.has(exercicio.id);
            return (
              <div key={exercicio.id} className="cartao cartao-exercicio cartao-linha">
                <GifExercicio exercicio={exercicio} />
                <span className="cartao-texto">
                  <strong>{exercicio.nome}</strong>
                  <span>{exercicio.musculo}</span>
                </span>
                {adicionado ? (
                  <button
                    type="button"
                    className="botao-redondo botao-redondo-ok"
                    aria-label={`Remover ${exercicio.nome} do meu treino`}
                    onClick={() => remover(exercicio.id)}
                  >
                    <IconeCheck tamanho={22} />
                  </button>
                ) : (
                  <button
                    type="button"
                    className="botao-redondo"
                    aria-label={`Adicionar ${exercicio.nome} ao meu treino`}
                    onClick={() => adicionar(exercicio.id)}
                  >
                    <IconeMais tamanho={22} />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}

      <Link href="/meu-treino" className="botao botao-escuro rodape-fixo">
        Ver meu treino · {textoQuantidade(total)}
      </Link>
    </div>
  );
}
