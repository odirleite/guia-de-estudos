# HU Estuda — Guia de Estudos EBSERH / HU Brasil (PWA)

Site/PWA **mobile-first** de estudos para o concurso da EBSERH (Administração e áreas comuns),
construído a partir do guia em HTML gerado no NotebookLM/Gemini
(`Guia_de_Estudos_para_Concurso_Ebserh.html`), com todo o conteúdo original preservado e
atualizações de 2026 (nova marca **HU Brasil**) a partir de fontes oficiais.

## O que foi preservado do guia original (sem perda)

| Item | Quantidade | Onde está |
|---|---|---|
| Aulas completas 01–05 (Português; RLM + Informática; Legislação EBSERH; SUS; Adm. Pública) | 5 aulas, com checklists de 15 metas | `index.html` (bloco gerado `AULAS-GERADAS`) |
| Flashcards com resposta fundamentada | 20 originais | `js/dados-originais.js` |
| Questões do simulado (5 literais das apostilas + 13 de fixação) | 18 originais | `js/dados-originais.js` |
| Questões da triagem de PDFs (novas, elaboradas, com explicação) | +32 | `js/dados-triagem.js` |
| Flashcards da triagem (VPN, Lei 12.550 arts. 5º–6º, improbidade/dolo, art. 200 CF) | +4 | `js/dados-triagem.js` |
| Lacunas/desatualizações/ruídos auditados | 7 itens | `js/dados-originais.js` |
| Módulos progressivos | 6 | `js/dados-originais.js` |
| Painel de desempenho (40% aulas + 40% simulado + 20% flashcards), gráfico por disciplina | — | `js/app.js` |
| Cronômetro de simulado, filtros, gabarito comentado, refazer questão | — | `js/app.js` |
| Oficina de redação: tema, textos motivadores, métricas, checklist, prompt p/ IA externa, exportar `.txt` | — | `index.html` + `js/app.js` |

## O que foi adicionado (fontes confiáveis)

- **Atualização 2026 — “EBSERH agora é HU Brasil”**: seção com os números da rede
  (45 HUFs, 87 mil trabalhadores, ~10 mil leitos, 500 mil cirurgias, 7 milhões de consultas),
  explicando que mudou o **nome fantasia/marca** e a **razão social permanece Ebserh**
  (Lei nº 12.550/2011, vínculo ao MEC). Fontes: Agência Gov (25/03/2026) e Portal HU Brasil.
- **+3 flashcards, +2 questões e +1 lacuna** sobre HU Brasil (selos “Atualização 2026”),
  em `js/dados-extras.js` — arquivo separado para nunca ser sobrescrito pela extração do original.
- **Gamificação**: XP derivado do progresso real (aula +100, meta +15, flashcard +25,
  questão certa +40, redação 220+ palavras +30), 7 níveis (Aprendiz HU → Lenda dos HUFs),
  15 conquistas desbloqueáveis e aviso em tempo real ao desbloquear.
- **Imagens por tema**: ilustrações SVG próprias para cada módulo/aula (livro, conjuntos,
  legislação, rede SUS, gestão/PDCA, simulado, redação e hero do hospital universitário).
- **PWA instalável**: `manifest.webmanifest`, ícones PNG 192/512/maskable + apple-touch,
  botão “Instalar app”, instruções para iOS, `offline.html` e Service Worker com cache
  do app-shell (funciona offline após o primeiro acesso).
- **Tema claro/escuro** com persistência, respeito a `prefers-color-scheme` e `prefers-reduced-motion`.
- **Mobile-first**: navegação inferior fixa no celular, alvos de toque ≥44px, tipografia
  Atkinson Hyperlegible (leitura) + Figtree (títulos), foco visível, `aria-live` nos placares.

## Navegação em abas (sem rolagem infinita)

O site é uma SPA com **abas por hash** — só a seção da aba ativa é exibida:
**Início** (hero + HU Brasil + fontes) • **Painel** (progresso/gamificação, lacunas e módulos) •
**Aulas** • **Flashcards** • **Simulado** (triagem + questões, com paginação de 10 em 10) • **Redação**.
As URLs são compartilháveis (`/#aulas`, `/#simulado`…), o botão voltar do navegador funciona e a
aba ativa é marcada no menu do topo e na barra inferior do celular.

## Triagem dos PDFs (Memorex, Dicas e Apostila 2019)

Os três PDFs do usuário (558 páginas) foram extraídos com `npm run triagem`
(`pdfjs-dist`, dev-only) e mapeados por matéria. Achados: a Apostila 2019 (Nova Concursos, 485 p.)
traz exercícios comentados em todas as matérias; o Memorex Rodada 03 (22 p.) é resumo de revisão com
2 questões-exemplo; o Dicas EBSERH (51 p.) são 40 dicas sem bateria de questões.
Como os PDFs trazem avisos de direitos autorais e o site é público, a triagem **não reproduz**
enunciados/alternativas das apostilas: gera **questões novas** nos mesmos temas/padrões, com
explicação fundamentada (Constituição, leis e regras). Detalhes na aba **Simulado → Triagem**.

## Stack (decisões de engenharia)

- **Zero-build, sem framework**: HTML semântico + CSS moderno (custom properties, grid,
  `color-mix`, safe-areas) + JavaScript clássico (ES2020) em arquivos separados.
  Motivo: o conteúdo é leitura + interações locais; zero-build elimina etapa de build,
  funciona até abrindo o arquivo no navegador e mantém o PWA leve no celular.
- **Progresso 100% local** em `localStorage` (`hu-estuda-ebserh-v1`): sem conta, sem servidor,
  sem coleta de dados. Exportação de relatório/redação em `.txt` via Blob.
- **Scripts de manutenção** (Node ≥18, só stdlib):
  - `npm start` — servidor estático de desenvolvimento (`scripts/servir.mjs`, porta 8080).
  - `npm run extrair -- <caminho-do-html-original>` — regenera `js/dados-originais.js` e as
    aulas em `index.html` a partir de um novo guia do NotebookLM.
  - `npm run icones` — regenera os PNGs a partir de `scripts/gerar-icones.mjs`.
  - `npm run triagem -- <pdfs…>` — extrai texto dos PDFs de origem (dev-only, `pdfjs-dist`).

## Como rodar localmente

```bash
npm start
# http://localhost:8080
```

Pré-requisitos do PWA instalável: **HTTPS** (ou `localhost`) — exigência dos navegadores
para Service Worker/instalação. Abrindo via `file://` o conteúdo e os estudos funcionam,
mas instalar/offline exigem servidor seguro.

## Instalar no celular

- **Android/Chrome e desktop**: toque em **“Instalar app”** no topo (ou no convite que
  aparece) e confirme.
- **iPhone/iPad (Safari)**: Compartilhar → **“Adicionar à Tela de Início”** → Adicionar.

## Publicar no GitHub + Vercel

```bash
git init && git add . && git commit -m "HU Estuda — PWA EBSERH/HU Brasil"
git branch -M main && git remote add origin <url-do-seu-repo> && git push -u origin main
```

Depois, na [Vercel](https://vercel.com): **Add New → Project → importar o repositório**.
Configuração: **Framework Preset = Other**, **Build Command vazio**, **Output Directory = `.`**
(é site estático zero-build; o `vercel.json` na raiz já ajusta os headers do `sw.js`/manifest).
Nunca commite os PDFs das apostilas — o `.gitignore` já bloqueia `*.pdf`.

Mantenha `index.html`, `sw.js`, `manifest.webmanifest`, `css/`, `js/` e `assets/` na raiz
do deploy. Ao atualizar conteúdo, suba a **`CACHE_VERSAO` em `sw.js`** (ex.: `hu-estuda-v2`)
para os celulares instalados receberem a nova versão (o app avisa “Nova versão disponível”).

## Estrutura

```
index.html                  casca + aulas embutidas (geradas) + todas as seções
css/styles.css              design system (light/dark, mobile-first)
js/dados-originais.js       GERADO do guia original (lacunas/módulos/cards/questões)
js/dados-extras.js          adições 2026 (HU Brasil) escritas à mão
js/dados-triagem.js         questões/flashcards novos da triagem dos PDFs (com explicações)
vercel.json                 headers corretos do SW/manifest no deploy Vercel
js/app.js                   estado, telas, gamificação, tema, instalação, SW
manifest.webmanifest        metadados do PWA instalável
sw.js                       Service Worker (precache + offline)
offline.html                fallback offline
assets/img/*.svg            ilustrações por tema
assets/icons/               favicon.svg + PNGs 192/512/maskable/180
scripts/                    servidor dev, extrator do guia, gerador de ícones
```

## Limitações conhecidas (herdadas do guia)

- A correção de redação por IA continua **externa**: o site gera o prompt calibrado
  (critérios FGV) para colar em qualquer assistente — comportamento preservado do original.
- O progresso vive **neste aparelho/navegador** (sem sincronização em nuvem).
- Material independente de estudos, sem vínculo oficial com EBSERH/HU Brasil, MEC ou FGV.
  Confira sempre o edital vigente em <https://www.gov.br/hubrasil>.
#   G u i a - d e - E s t u d o s  
 