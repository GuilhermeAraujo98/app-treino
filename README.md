# App de Treino

App simples para quem está começando na academia. Cada exercício mostra um **GIF de demonstração**, o **nome**, **séries e repetições**, o **músculo trabalhado** e uma **dica de execução**.

- Treinos prontos (A, B e C) e opção de **montar o próprio treino**.
- Pergunta o nome da pessoa no primeiro acesso e dá boas-vindas com ele.
- Feito com Next.js + TypeScript. **Não usa banco de dados nem nuvem**: os exercícios ficam em arquivos do projeto, e o nome e o "Meu treino" de cada pessoa ficam salvos no próprio aparelho (navegador).

---

## 1. O que instalar no computador

1. **Node.js** versão 20 ou mais nova (a versão LTS): <https://nodejs.org>
2. **Git**: <https://git-scm.com>
3. **VS Code**: <https://code.visualstudio.com>

## 2. Abrir e rodar no computador

1. Descompacte o `.zip` em uma pasta (ex.: `Documentos/app-treino`).
2. Abra o VS Code → **Arquivo → Abrir Pasta…** → escolha a pasta `app-treino`.
3. Abra o terminal do VS Code (**Terminal → Novo Terminal**) e rode:

```bash
npm install
npm run dev
```

4. Abra <http://localhost:3000> no navegador. Para ver como fica no celular, use o modo responsivo do navegador (F12 → ícone de celular) ou acesse pelo IP do computador na mesma rede Wi-Fi.

Para conferir se os dados estão certos e ver quais GIFs ainda faltam:

```bash
npm run verificar
```

## 3. Enviar para o GitHub

1. Em <https://github.com/new>, crie um repositório **vazio** (sem README, sem .gitignore). Anote a URL, algo como `https://github.com/seu-usuario/app-treino.git`.
2. No terminal do VS Code, dentro da pasta do projeto:

```bash
git init
git add .
git commit -m "Primeira versão do app de treino"
git branch -M main
git remote add origin https://github.com/seu-usuario/app-treino.git
git push -u origin main
```

(Se preferir, o painel **Controle do Código-Fonte** do VS Code faz o mesmo com botões.)

## 4. Publicar na Vercel

1. Entre em <https://vercel.com> com a conta do GitHub.
2. **Add New… → Project** e escolha o repositório `app-treino`.
3. A Vercel reconhece o Next.js sozinha: não precisa mudar nada. Clique em **Deploy**.
4. Pronto: a partir daí, **todo `git push` na branch `main` publica uma nova versão automaticamente**.

---

## 5. Colocar os GIFs

Os GIFs ficam na pasta `public/gifs/`. Cada arquivo tem o **mesmo nome do id do exercício**. Enquanto o arquivo não existir, o app mostra um espaço reservado ("GIF em breve").

| Exercício | Arquivo |
| --- | --- |
| Agachamento livre | `public/gifs/agachamento-livre.gif` |
| Leg press | `public/gifs/leg-press.gif` |
| Cadeira extensora | `public/gifs/cadeira-extensora.gif` |
| Elevação pélvica | `public/gifs/elevacao-pelvica.gif` |
| Panturrilha em pé | `public/gifs/panturrilha-em-pe.gif` |
| Mesa flexora | `public/gifs/mesa-flexora.gif` |
| Afundo | `public/gifs/afundo.gif` |
| Supino reto | `public/gifs/supino-reto.gif` |
| Supino inclinado com halteres | `public/gifs/supino-inclinado-com-halteres.gif` |
| Crucifixo na máquina | `public/gifs/crucifixo-na-maquina.gif` |
| Desenvolvimento com halteres | `public/gifs/desenvolvimento-com-halteres.gif` |
| Elevação lateral | `public/gifs/elevacao-lateral.gif` |
| Puxada frontal | `public/gifs/puxada-frontal.gif` |
| Remada baixa | `public/gifs/remada-baixa.gif` |
| Remada unilateral com halter | `public/gifs/remada-unilateral-com-halter.gif` |
| Rosca direta | `public/gifs/rosca-direta.gif` |
| Tríceps na polia | `public/gifs/triceps-na-polia.gif` |
| Prancha | `public/gifs/prancha.gif` |
| Abdominal tradicional | `public/gifs/abdominal-tradicional.gif` |

Dicas: prefira GIFs leves (em torno de 1 MB, largura de uns 400 a 600 px) para abrir rápido no celular, em loop e mostrando uma repetição completa.

### Sobre o site gifdotreino.com

O site <https://www.gifdotreino.com/> mostra a biblioteca de exercícios em GIF, mas, na página principal, **não oferece download nem informa uma licença de uso**: só traz o aviso "Todos os direitos reservados" e um e-mail de contato (gifdotreino@gmail.com). Por isso, **antes de copiar os GIFs para o app e publicar, peça autorização por escrito ao site** (ou use GIFs próprios ou de um banco com licença que permita o uso). Isso vale principalmente se o app for público ou comercial.

---

## 6. Adicionar um exercício

1. Salve o GIF em `public/gifs/` (ex.: `public/gifs/remada-curvada.gif`).
2. Em `src/data/exercicios.json`, acrescente um bloco com um `id` único (minúsculas, sem acento, hífen no lugar de espaço):

```json
{
  "id": "remada-curvada",
  "nome": "Remada curvada",
  "musculo": "Costas",
  "series": 3,
  "repeticoes": 12,
  "dica": "Incline o tronco com as costas retas e leve a barra em direção à barriga.",
  "gif": "/gifs/remada-curvada.gif",
  "ativo": true
}
```

- `musculo` define o filtro da biblioteca. Se usar um músculo novo, o filtro aparece sozinho.
- Para exercícios medidos em tempo (como a prancha), acrescente `"unidade": "s"`: o app passa a mostrar segundos.

3. Para entrar em um treino pronto, acrescente o `id` à lista desse treino em `src/data/treinos.json`. Sem isso, o exercício aparece só na biblioteca.
4. Rode `npm run verificar` e `npm run dev` para conferir.
5. Publique: `git add .`, `git commit -m "Novo exercício"`, `git push`. A Vercel atualiza o app sozinha em poucos minutos.

## 7. Excluir um exercício

- **Esconder (recomendado)**: mude `"ativo"` para `false` em `src/data/exercicios.json`. Ele some da biblioteca e dos treinos, e dá para reativar depois. Remova também o `id` dos treinos prontos em `treinos.json`, se estiver lá.
- **Apagar de vez**: remova o bloco do exercício, o `id` em `treinos.json` e o GIF de `public/gifs/`. O histórico do Git guarda a versão antiga.

Treinos que as pessoas já montaram ignoram exercícios escondidos ou apagados, então nada quebra.

## 8. Mudar os treinos prontos

Edite `src/data/treinos.json`: troque o título, a duração ou a lista de `exercicios` (pelos ids, na ordem desejada). Para criar um treino D, copie um bloco e use `"id": "d"`, `"letra": "D"`.

## 9. Estrutura das pastas

```
app-treino/
├── public/gifs/            GIFs dos exercícios (um por id)
├── scripts/verificar.mjs   confere os dados e lista os GIFs que faltam
└── src/
    ├── data/
    │   ├── exercicios.json   a lista de exercícios
    │   └── treinos.json      os treinos prontos A, B e C
    ├── lib/
    │   ├── tipos.ts          formatos dos dados
    │   ├── dados.ts          funções que leem os JSONs
    │   ├── estado.tsx        nome e "Meu treino" salvos no aparelho
    │   └── useTreino.ts      resolve um treino (pronto ou "meu")
    ├── components/           GIF, barra de abas, ícones
    └── app/                  as telas
        ├── page.tsx              Início (e primeiro acesso: pergunta o nome)
        ├── biblioteca/           biblioteca de exercícios
        ├── meu-treino/           treino montado pela pessoa
        └── treino/[id]/          lista do treino e tela de cada exercício
```

## 10. Bom saber

- O nome e o "Meu treino" ficam no navegador de cada pessoa (localStorage). Se ela limpar os dados do navegador ou trocar de aparelho, começa do zero. Para levar o treino entre aparelhos, seria preciso um serviço na nuvem, o que está fora do escopo desta versão.
- As séries, repetições e dicas iniciais são sugestões para iniciantes. Vale uma revisão de um profissional de educação física antes de publicar.
- O app tem caráter informativo e não substitui a orientação de um profissional.
