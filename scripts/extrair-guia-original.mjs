// Extrai o conteúdo do guia original (HTML do NotebookLM/Gemini) para:
//  1) js/dados-originais.js  (lacunas, módulos, flashcards e questões)
//  2) bloco AULAS-GERADAS dentro de index.html (aulas 01–05, na íntegra)
// Uso: node scripts/extrair-guia-original.mjs [caminho-do-html-original]
// Sem dependências: usa apenas vm/fs/path da stdlib do Node.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const fonte =
  process.argv[2] || 'C:\\Users\\Odirlei\\Downloads\\Guia_de_Estudos_para_Concurso_Ebserh.html';

if (!fs.existsSync(fonte)) {
  console.error(`Arquivo-fonte não encontrado: ${fonte}`);
  process.exit(1);
}

const html = fs.readFileSync(fonte, 'utf8');
const scriptMatch = html.match(/<script[^>]*>([\s\S]*?)<\/script>/i);
if (!scriptMatch) throw new Error('Nenhum <script> encontrado no guia original.');

// Executa o script original num contexto isolado só para recuperar as
// constantes de dados (nenhuma função de DOM é chamada).
const ctx = {
  console,
  document: { addEventListener() {}, getElementById: () => null, querySelectorAll: () => [] },
  localStorage: { getItem: () => null, setItem() {} },
  navigator: {},
  setInterval: () => 0,
  clearInterval() {},
};
ctx.window = ctx;
ctx.globalThis = ctx;
vm.createContext(ctx);
vm.runInContext(
  scriptMatch[1] +
    '\n;globalThis.__DADOS={LACUNAS_DATA,MODULOS_DATA,FLASHCARDS_DATA,QUESTOES_DATA};',
  ctx,
  { timeout: 10000 },
);
const D = ctx.__DADOS;

// ---------- extração das aulas (divs balanceadas) ----------
function extrairDivPorClasse(texto, classe) {
  const re = /<div\b[^>]*>/gi;
  let m;
  while ((m = re.exec(texto)) !== null) {
    const cls = (m[0].match(/class="([^"]*)"/) || [])[1] || '';
    if (!cls.split(/\s+/).includes(classe)) continue;
    const inicio = m.index + m[0].length;
    let profundidade = 1;
    const re2 = /<div\b[^>]*>|<\/div\s*>/gi;
    re2.lastIndex = inicio;
    let t;
    while ((t = re2.exec(texto)) !== null) {
      if (t[0].startsWith('</')) {
        profundidade -= 1;
        if (profundidade === 0) return texto.slice(inicio, t.index);
      } else profundidade += 1;
    }
    throw new Error(`<div class="${classe}"> sem fechamento.`);
  }
  throw new Error(`<div class="${classe}"> não encontrada.`);
}

const limpar = (s) =>
  s
    .replace(/\son\w+="[^"]*"/gi, '')
    .replace(/\son\w+='[^']*'/gi, '')
    .trim();

const IMAGENS = {
  m1: ['assets/img/modulo-portugues.svg', 'Livro aberto e pena de escrita, símbolos de Língua Portuguesa e interpretação de texto.', 'Argumentação, ortografia e morfossintaxe dominam a Aula 01.'],
  m2: ['assets/img/modulo-logica.svg', 'Diagramas de conjuntos, símbolos de conectivos lógicos e percentual, símbolos de Raciocínio Lógico e Matemática.', 'Conectivos, conjuntos e regra de três: a lógica da Aula 02.'],
  m3: ['assets/img/modulo-legislacao.svg', 'Prédio de colunas com escudo de verificação, símbolo de legislação e governança institucional.', 'Natureza jurídica, Lei 12.550/2011 e governança na Aula 03.'],
  m4: ['assets/img/modulo-sus.svg', 'Rede de nós conectados com coração e cruz ao centro, símbolo do SUS e das Redes de Atenção à Saúde.', 'Princípios do SUS, RAS e humanização na Aula 04.'],
  m5: ['assets/img/modulo-admin.svg', 'Painel com gráficos, engrenagem e ciclo PDCA, símbolos de Administração Pública e gestão.', 'PODC, orçamento e Direito Administrativo na Aula 05.'],
};

function artigoAula(n) {
  const marcador = `id="modulo-${n}"`;
  const i = html.indexOf(marcador);
  if (i < 0) throw new Error(`Aula ${n} não localizada no guia original.`);
  const inicio = html.lastIndexOf('<article', i);
  const fim = html.indexOf('</article>', i) + '</article>'.length;
  const artigo = html.slice(inicio, fim);
  const titulo = (artigo.match(/<h3 class="lesson-title">([\s\S]*?)<\/h3>/) || [])[1]
    ?.replace(/<[^>]+>/g, '')
    .trim();
  if (!titulo) throw new Error(`Título da aula ${n} não localizado.`);
  const corpo = limpar(extrairDivPorClasse(artigo, 'lesson-body'));
  const checklist = limpar(extrairDivPorClasse(artigo, 'checklist-grid'));
  const [img, alt, legenda] = IMAGENS[`m${n}`];
  const num = String(n).padStart(2, '0');
  return `<article class="lesson-card" id="modulo-${n}" aria-labelledby="titulo-aula-${n}">
        <header class="lesson-header">
          <div>
            <span class="chip" data-status="info" id="badge-aula-m${n}">Módulo ${num} • Pendente</span>
            <h3 class="lesson-title" id="titulo-aula-${n}">${titulo}</h3>
          </div>
          <button type="button" class="btn btn--concluir" id="btn-concluir-m${n}" data-lesson-toggle="m${n}" aria-pressed="false">Marcar aula como concluída</button>
        </header>
        <figure class="lesson-figure">
          <img src="${img}" alt="${alt}" loading="lazy" width="800" height="520">
          <figcaption>${legenda}</figcaption>
        </figure>
        <div class="lesson-body">
${corpo}
        </div>
        <div class="checklist-grid" aria-label="Metas do Módulo ${num}">
${checklist}
        </div>
      </article>`;
}

// ---------- saídas ----------
const dados = {
  lacunas: D.LACUNAS_DATA,
  modulos: D.MODULOS_DATA,
  flashcards: D.FLASHCARDS_DATA,
  questoes: D.QUESTOES_DATA,
};
const js =
  '// GERADO por scripts/extrair-guia-original.mjs a partir do guia original do NotebookLM.\n' +
  '// Não editar à mão: adições manuais ficam em js/dados-extras.js.\n' +
  "'use strict';\nwindow.DADOS_ORIGINAIS = " +
  JSON.stringify(dados, null, 2).replace(/</g, '\\u003c') +
  ';\n';
fs.writeFileSync(path.join(raiz, 'js', 'dados-originais.js'), js, 'utf8');

const caminhoIndex = path.join(raiz, 'index.html');
let index = fs.readFileSync(caminhoIndex, 'utf8');
const bloco = [1, 2, 3, 4, 5].map(artigoAula).join('\n\n      ');
index = index.replace(
  /<!-- AULAS-GERADAS:INICIO[\s\S]*?<!-- AULAS-GERADAS:FIM -->/,
  `<!-- AULAS-GERADAS:INICIO -->\n      <!-- Gerado por scripts/extrair-guia-original.mjs — não editar à mão. -->\n      ${bloco}\n      <!-- AULAS-GERADAS:FIM -->`,
);
fs.writeFileSync(caminhoIndex, index, 'utf8');

console.log(
  `OK lacunas=${dados.lacunas.length} modulos=${dados.modulos.length} flashcards=${dados.flashcards.length} questoes=${dados.questoes.length} aulas=5`,
);
