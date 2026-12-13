// Extração de texto dos PDFs de origem para TRIAGEM de temas/questões
// (ferramenta de manutenção, não entra no site publicado).
// Uso: node scripts/extrair-texto-pdfs.mjs [pdf1] [pdf2] ...
// Saída: textos com marcadores de página em %TEMP%/opencode/pdfs-texto/.
import fs from 'node:fs';
import path from 'node:path';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';

const DESTINO = 'C:/Users/Odirlei/AppData/Local/Temp/opencode/pdfs-texto';
fs.mkdirSync(DESTINO, { recursive: true });

const ARQUIVOS = process.argv.slice(2).length
  ? process.argv.slice(2)
  : [
      'C:/Users/Odirlei/Downloads/memorex-ebserh-assistente-administrativo-rodada-03.pdf',
      'C:/Users/Odirlei/Downloads/dicas-ebserh.pdf',
      'C:/Users/Odirlei/Downloads/ebserh-assistente-administrativo-2019.pdf',
    ];

function montarTextoPagina(itens) {
  const linhas = new Map();
  for (const it of itens) {
    const y = Math.round(it.transform[5]);
    const chave = Math.abs(y) < 3 ? y : y;
    if (!linhas.has(chave)) linhas.set(chave, []);
    linhas.get(chave).push({ x: it.transform[4], s: it.str });
  }
  return [...linhas.entries()]
    .sort((a, b) => b[0] - a[0])
    .map(([, partes]) => partes.sort((a, b) => a.x - b.x).map((p) => p.s).join(' '))
    .join('\n');
}

for (const arquivo of ARQUIVOS) {
  const dados = new Uint8Array(fs.readFileSync(arquivo));
  const tarefa = getDocument({ data: dados, disableFontFace: true });
  const pdf = await tarefa.promise;
  const nome = path.basename(arquivo, '.pdf');
  const paginasTexto = [];
  let totalChars = 0, paginasVazias = 0;
  for (let p = 1; p <= pdf.numPages; p++) {
    const pagina = await pdf.getPage(p);
    const tc = await pagina.getTextContent();
    const texto = montarTextoPagina(tc.items);
    totalChars += texto.length;
    if (texto.trim().length < 50) paginasVazias++;
    paginasTexto.push(`\n===== PÁGINA ${p} =====\n${texto}`);
    pagina.cleanup();
  }
  const saida = path.join(DESTINO, `${nome}.txt`);
  fs.writeFileSync(saida, paginasTexto.join(''), 'utf8');
  const amostra = paginasTexto.slice(0, 2).join('').replace(/\s+/g, ' ').slice(0, 700);
  const tudo = paginasTexto.join('').toLowerCase();
  const conta = (termo) => tudo.split(termo).length - 1;
  console.log(`\n### ${nome}`);
  console.log(`páginas=${pdf.numPages} chars=${totalChars} média/pág=${Math.round(totalChars / pdf.numPages)} vazias(<50)=${paginasVazias}`);
  console.log(`"questão"=${conta('questão')} "gabarito"=${conta('gabarito')} "alternativa"=${conta('alternativa')} "resposta"=${conta('resposta')}`);
  console.log(`amostra: ${amostra}`);
  try { await tarefa.destroy(); } catch { /* versão sem destroy */ }
}
