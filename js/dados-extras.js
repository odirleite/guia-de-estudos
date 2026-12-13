// Conteúdo ADICIONAL (Atualização 2026 — HU Brasil), escrito à mão a partir de
// fontes oficiais. Fica separado de js/dados-originais.js para que uma nova
// extração do guia original nunca sobrescreva estes itens.
// Fontes: Agência Gov (25/03/2026) e Portal HU Brasil (gov.br/hubrasil).
'use strict';

window.DADOS_EXTRAS = {
  lacunas: [
    {
      id: 'lac-8',
      categoria: 'desatualizacao',
      severidade: 'alert',
      badge: 'Atualização 2026',
      titulo: 'Ebserh vira HU Brasil: materiais antigos só trazem a sigla Ebserh',
      descricao:
        'Em 25/03/2026, a Empresa Brasileira de Serviços Hospitalares (Ebserh) apresentou a nova marca HU Brasil (Hospitais Universitários Federais). A mudança é do nome fantasia/marca: a razão social permanece Ebserh, empresa pública criada pela Lei nº 12.550/2011 e vinculada ao MEC. Apostilas anteriores a 2026 não trazem "HU Brasil" — em prova, trate a troca como atualização do nome fantasia, não como extinção da empresa. (Agência Gov, 25/03/2026; Portal HU Brasil.)',
    },
  ],

  flashcards: [
    {
      id: 'fc-21',
      modulo: 'm3',
      moduloNome: 'Módulo 03 • Legislação EBSERH',
      fonte: 'Atualização 2026 — Agência Gov (25/03/2026)',
      frente:
        'O que exatamente mudou quando a Ebserh passou a se chamar HU Brasil em março de 2026?',
      verso:
        'Mudou o nome fantasia/marca: a empresa passou a se apresentar como HU Brasil (Hospitais Universitários Federais). A razão social continua sendo Empresa Brasileira de Serviços Hospitalares (Ebserh) — é a mesma empresa pública da Lei nº 12.550/2011, vinculada ao MEC, com sede em Brasília-DF.',
    },
    {
      id: 'fc-22',
      modulo: 'm3',
      moduloNome: 'Módulo 03 • Legislação EBSERH',
      fonte: 'Atualização 2026 — Portal HU Brasil / Agência Gov',
      frente:
        'Quais são os números da rede apresentados no lançamento da marca HU Brasil?',
      verso:
        '45 hospitais federais universitários, 87 mil trabalhadores, quase 10 mil leitos, 500 mil cirurgias e 7 milhões de consultas realizadas em todo o Brasil (Agência Gov, 25/03/2026). Os HUFs fazem parte da rede SUS e prestam assistência gratuita médico-hospitalar, ambulatorial e de apoio diagnóstico e terapêutico à comunidade.',
    },
    {
      id: 'fc-23',
      modulo: 'm4',
      moduloNome: 'Módulo 04 • SUS e Políticas de Saúde',
      fonte: 'Atualização 2026 — Portal HU Brasil',
      frente:
        'A troca para HU Brasil alterou o vínculo ministerial ou a gratuidade dos serviços no SUS?',
      verso:
        'Não. O vínculo continua com o Ministério da Educação (MEC) — e não com o Ministério da Saúde —, observando-se nas atividades assistenciais as orientações do Ministério da Saúde. Os serviços continuam gratuitos no âmbito do SUS (art. 3º da Lei nº 12.550/2011), com apoio ao ensino, à pesquisa e à extensão nas IFES.',
    },
  ],

  questoes: [
    {
      id: 'q19',
      origem: 'atualizacao',
      origemLabel: 'Atualização 2026 • HU Brasil',
      modulo: 'm3',
      moduloNome: 'Legislação EBSERH',
      notaRecorte:
        'Questão de fixação elaborada a partir de fonte oficial (Agência Gov, 25/03/2026).',
      enunciado:
        'Em março de 2026, a Ebserh apresentou a marca HU Brasil. Sobre essa mudança, assinale a alternativa correta:',
      alternativas: [
        'A Lei nº 12.550/2011 foi revogada e criada uma nova empresa pública, a HU Brasil.',
        'Mudou apenas o nome fantasia/marca; a razão social permanece Empresa Brasileira de Serviços Hospitalares (Ebserh), empresa pública vinculada ao MEC.',
        'A empresa passou a ser vinculada ao Ministério da Saúde, deixando o Ministério da Educação.',
        'A marca HU Brasil extinguiu a gratuidade dos serviços prestados no âmbito do SUS.',
        'Hospitais Universitários Federais deixaram de integrar a rede SUS com a nova marca.',
      ],
      correta: 1,
      explicacao:
        'Gabarito: alternativa B. A Agência Gov (25/03/2026) informa que a alteração é do nome fantasia/marca, e não da razão social, que continua sendo Ebserh — a mesma empresa pública criada em 2011 pela Lei nº 12.550/2011, vinculada ao MEC, que presta serviços gratuitos de assistência médico-hospitalar no SUS e apoio ao ensino, à pesquisa e à extensão.',
    },
    {
      id: 'q20',
      origem: 'atualizacao',
      origemLabel: 'Atualização 2026 • HU Brasil',
      modulo: 'm3',
      moduloNome: 'Legislação EBSERH',
      notaRecorte:
        'Questão de fixação elaborada a partir de fonte oficial (Agência Gov, 25/03/2026).',
      enunciado:
        'De acordo com os números divulgados no lançamento da marca HU Brasil, a rede administrada pela Ebserh conta com:',
      alternativas: [
        '12 hospitais universitários federais, 9 mil trabalhadores e 500 leitos.',
        '45 hospitais federais universitários, 87 mil trabalhadores e quase 10 mil leitos.',
        '100 hospitais universitários federais, 200 mil trabalhadores e 50 mil leitos.',
        '25 hospitais universitários federais, todos localizados na Região Sudeste.',
        '45 hospitais universitários federais, sem trabalhadores celetistas.',
      ],
      correta: 1,
      explicacao:
        'Gabarito: alternativa B. Segundo a Agência Gov (25/03/2026), a rede conta com 45 hospitais federais universitários, 87 mil trabalhadores, quase 10 mil leitos, cerca de 500 mil cirurgias e 7 milhões de consultas em todo o Brasil. Os empregados da Ebserh/HU Brasil são celetistas (CLT), ponto já cobrado na Aula 03.',
    },
  ],
};
