// Confere os dados do app antes de você enviar ao GitHub.
// Uso: npm run verificar
//
// - Erros (travam com código 1): campo faltando, id repetido, treino apontando para exercício inexistente.
// - Avisos: GIFs que ainda não foram colocados em public/gifs.

import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");

function lerJson(caminho) {
  try {
    return JSON.parse(readFileSync(join(raiz, caminho), "utf8"));
  } catch (erro) {
    console.error(`\n✖ Não consegui ler ${caminho}: ${erro.message}`);
    console.error("  Dica: confira vírgulas e aspas no arquivo (cada item, menos o último, termina em vírgula).");
    process.exit(1);
  }
}

const exercicios = lerJson("src/data/exercicios.json");
const treinos = lerJson("src/data/treinos.json");

const erros = [];
const avisos = [];
const camposObrigatorios = ["id", "nome", "musculo", "series", "repeticoes", "dica", "gif", "ativo"];
const idsConhecidos = new Set();
const idsAtivos = new Set();

for (const exercicio of exercicios) {
  const nome = exercicio.id ?? exercicio.nome ?? "(sem id)";

  for (const campo of camposObrigatorios) {
    if (exercicio[campo] === undefined || exercicio[campo] === "") {
      erros.push(`Exercício "${nome}": falta o campo "${campo}".`);
    }
  }

  if (typeof exercicio.id === "string") {
    if (!/^[a-z0-9-]+$/.test(exercicio.id)) {
      erros.push(`Exercício "${nome}": o id deve ter só letras minúsculas sem acento, números e hífen.`);
    }
    if (idsConhecidos.has(exercicio.id)) {
      erros.push(`Id repetido: "${exercicio.id}".`);
    }
    idsConhecidos.add(exercicio.id);
    if (exercicio.ativo) idsAtivos.add(exercicio.id);
  }

  if (typeof exercicio.gif === "string" && !exercicio.gif.startsWith("/gifs/")) {
    erros.push(`Exercício "${nome}": o campo "gif" deve começar com /gifs/ (ex.: /gifs/${exercicio.id}.gif).`);
  }
  if (!Number.isInteger(exercicio.series) || !Number.isInteger(exercicio.repeticoes)) {
    erros.push(`Exercício "${nome}": "series" e "repeticoes" devem ser números inteiros.`);
  }
}

for (const treino of treinos) {
  for (const id of treino.exercicios ?? []) {
    if (!idsConhecidos.has(id)) {
      erros.push(`Treino ${treino.letra}: o exercício "${id}" não existe em exercicios.json.`);
    } else if (!idsAtivos.has(id)) {
      avisos.push(`Treino ${treino.letra}: o exercício "${id}" está com "ativo": false e não vai aparecer.`);
    }
  }
}

const gifsFaltando = exercicios.filter(
  (exercicio) =>
    exercicio.ativo &&
    typeof exercicio.gif === "string" &&
    exercicio.gif.startsWith("/gifs/") &&
    !existsSync(join(raiz, "public", exercicio.gif)),
);

const ativos = exercicios.filter((exercicio) => exercicio.ativo).length;
console.log(`Exercícios: ${exercicios.length} (${ativos} ativos) · Treinos prontos: ${treinos.length}`);
console.log(`GIFs encontrados: ${ativos - gifsFaltando.length} de ${ativos}`);

if (gifsFaltando.length > 0) {
  console.log("\nGIFs que ainda faltam (salve cada um em public/gifs com exatamente este nome):");
  for (const exercicio of gifsFaltando) {
    console.log(`  • public${exercicio.gif}   ← ${exercicio.nome}`);
  }
  console.log("\nEnquanto o GIF não existir, o app mostra um espaço reservado no lugar.");
}

for (const aviso of avisos) console.log(`\n⚠ ${aviso}`);

if (erros.length > 0) {
  console.error("\nErros encontrados:");
  for (const erro of erros) console.error(`  ✖ ${erro}`);
  process.exit(1);
}

console.log("\n✔ Dados válidos.");
