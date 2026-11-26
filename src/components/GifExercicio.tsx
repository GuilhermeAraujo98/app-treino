"use client";

import { useEffect, useRef, useState } from "react";
import type { Exercicio } from "@/lib/tipos";
import { IconePlay } from "./Icones";

type Props = {
  exercicio: Exercicio;
  tamanho?: "grande" | "pequeno";
};

/**
 * Mostra o GIF do exercício. Se o arquivo ainda não existir em public/gifs,
 * mostra um espaço reservado em vez de uma imagem quebrada.
 */
export default function GifExercicio({ exercicio, tamanho = "pequeno" }: Props) {
  const [falhou, setFalhou] = useState(false);
  const imagem = useRef<HTMLImageElement>(null);

  // Se a imagem já falhou antes do React assumir a página, o onError não dispara: confere aqui.
  useEffect(() => {
    const img = imagem.current;
    setFalhou(Boolean(img && img.complete && img.naturalWidth === 0));
  }, [exercicio.gif]);

  const grande = tamanho === "grande";

  return (
    <div className={`gif gif-${tamanho}`}>
      {falhou ? (
        <div className="gif-vazio">
          <span className="gif-play">
            <IconePlay tamanho={grande ? 22 : 14} />
          </span>
          {grande && (
            <>
              <strong>GIF em breve</strong>
              <span>Salve o arquivo em public{exercicio.gif}</span>
            </>
          )}
        </div>
      ) : (
        <img
          ref={imagem}
          src={exercicio.gif}
          alt={grande ? `Demonstração do exercício ${exercicio.nome}` : ""}
          loading={grande ? "eager" : "lazy"}
          onError={() => setFalhou(true)}
        />
      )}
    </div>
  );
}
