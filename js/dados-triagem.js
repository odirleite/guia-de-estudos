// Questões e flashcards da TRIAGEM dos PDFs do usuário
// (Memorex Rodada 03, Dicas EBSERH Memoriza.aí e Apostila Assistente
// Administrativo 2019 — Nova Concursos, Edital nº 04/2019).
//
// Os PDFs trazem avisos de direitos autorais (“proibida cópia”). Por isso a
// triagem analisou temas, padrões de cobrança e lacunas, e este arquivo traz
// questões NOVAS, elaboradas para o estudo, com gabarito fundamentado na
// legislação e nas regras das disciplinas — sem reproduzir o texto das
// apostilas. Os tópicos seguem o resumo abaixo:
//  - Apostila 2019 (485 p.): exercícios comentados em todas as matérias;
//    padrões fortes em interpretação, lógica, informática (redes/VPN) e
//    conhecimentos específicos.
//  - Memorex Rodada 03 (22 p.): resumo “decoreba” — art. 200 da CF,
//    improbidade/dolo e princípios da Administração.
//  - Dicas EBSERH (51 p.): Dicas 1–40 (SUS e Lei 12.550/2011; Português,
//    RLM e Informática) — confirma os temas de alta incidência das aulas.
'use strict';

window.DADOS_TRIAGEM = {
  flashcards: [
    {
      id: 'fc-t1',
      modulo: 'm2',
      moduloNome: 'Módulo 02 • RLM e Informática',
      fonte: 'Triagem — Informática (rede/VPN), Apostila 2019',
      frente: 'O que é uma VPN e por que ela é segura para acessar a rede de uma instituição pela internet?',
      verso:
        'VPN (Virtual Private Network, Rede Particular Virtual) cria um “túnel” criptografado entre o computador do usuário e a rede privada da instituição sobre uma rede pública (internet). Os dados trafegam encapsulados e criptografados, reduzindo o risco de interceptação — uso clássico: filiais e home office acessando arquivos e sistemas internos.',
    },
    {
      id: 'fc-t2',
      modulo: 'm3',
      moduloNome: 'Módulo 03 • Legislação EBSERH',
      fonte: 'Triagem — Lei nº 12.550/2011, arts. 5º e 6º (texto oficial)',
      frente: 'Como é a contratação da EBSERH (art. 5º) e o que o contrato com as IFES deve prever (art. 6º)?',
      verso:
        'Art. 5º: é dispensada a licitação para a contratação da EBSERH pela administração pública para atividades de seu objeto social. Art. 6º: a prestação ocorre mediante contrato com as instituições federais de ensino/congêneres, que deve prever obrigações, metas de desempenho, indicadores, prazos, sistemática de acompanhamento/avaliação — com ampla divulgação na internet dos dois sites.',
    },
    {
      id: 'fc-t3',
      modulo: 'm5',
      moduloNome: 'Módulo 05 • Adm. Pública e Dir. Adm.',
      fonte: 'Triagem — Lei nº 8.429/1992 com alterações da Lei nº 14.230/2021',
      frente: 'Após a Lei nº 14.230/2021, qual é o elemento subjetivo exigido para o ato de improbidade administrativa?',
      verso:
        'Dolo: vontade livre e consciente de alcançar o resultado ilícito tipificado nos arts. 9º, 10 ou 11 da Lei nº 8.429/1992 (art. 1º, § 2º). A mera voluntariedade da conduta não basta e a modalidade culposa foi afastada — negligência sem dolo, em regra, não configura improbidade (pode gerar outras responsabilidades).',
    },
    {
      id: 'fc-t4',
      modulo: 'm4',
      moduloNome: 'Módulo 04 • SUS e Políticas de Saúde',
      fonte: 'Triagem — CF/88, art. 200 (resumo Memorex, Dica 14)',
      frente: 'cite 4 competências do SUS listadas no art. 200 da Constituição Federal.',
      verso:
        'Entre outras: (1) controlar e fiscalizar procedimentos, produtos e substâncias de interesse para a saúde; (2) participar da produção de medicamentos, equipamentos, imunobiológicos, hemoderivados e outros insumos; (3) executar ações de vigilância sanitária e epidemiológica e de saúde do trabalhador; (4) ordenar a formação de recursos humanos na área de saúde. Também: formular a política de medicamentos e participar do saneamento básico.',
    },
  ],

  questoes: [
    // ---------- Língua Portuguesa (m1) ----------
    {
      id: 'q21', origem: 'triagem', origemLabel: 'Triagem das apostilas • elaborada p/ estudo', modulo: 'm1', moduloNome: 'Língua Portuguesa',
      notaRecorte: 'Tema de alta incidência: tipologia/gêneros (Dica 28 Memoriza.aí; Apostila 2019, interpretação).',
      enunciado: 'Um memorando interno determina que todos os setores devolvam os prontuários até sexta-feira, sob pena de registro funcional. Predomina, nesse texto, a tipologia:',
      alternativas: [
        'Narrativa, porque relata fatos em sequência temporal.',
        'Descritiva, porque retrata características de ambientes.',
        'Injuntiva (imperativa), porque objetiva instruir, ordenar ou determinar condutas.',
        'Argumentativa, porque defende uma tese com provas.',
        'Expositiva, porque apenas informa conceitos sem intenção de ação.',
      ],
      correta: 2,
      explicacao: 'Gabarito: C. A tipologia se define pela intenção predominante. Determinar prazo e impor consequência é função injuntiva típica de memorandos, ofícios normativos, editais e instruções de serviço — gêneros variados podem veicular o mesmo tipo predominante.',
    },
    {
      id: 'q22', origem: 'triagem', origemLabel: 'Triagem das apostilas • elaborada p/ estudo', modulo: 'm1', moduloNome: 'Língua Portuguesa',
      notaRecorte: 'Novo Acordo Ortográfico (Dica 21; questão literal IBFC já está no simulado).',
      enunciado: 'Assinale a alternativa em que todas as palavras estão grafadas corretamente segundo o Novo Acordo Ortográfico:',
      alternativas: [
        'Enjoo, creem, tranqüilo.',
        'Ideia, heroico, assembleia.',
        'Chapéus sem acento, heróis sem acento.',
        'Vôo, leem, agüentar.',
        'Müller sem trema, linguiça com trema.',
      ],
      correta: 1,
      explicacao: 'Gabarito: B. Os ditongos abertos “ei/oi” perderam o acento agudo em paroxítonas (ideia, heroico, assembleia), mas o mantêm em oxítonas (chapéus, heróis). O trema foi abolido em palavras portuguesas/aportuguesadas (tranquilo, aguentar), subsistindo só em nomes próprios estrangeiros e derivados (Müller). “Voo” e “leem” não levam acento.',
    },
    {
      id: 'q23', origem: 'triagem', origemLabel: 'Triagem das apostilas • elaborada p/ estudo', modulo: 'm1', moduloNome: 'Língua Portuguesa',
      notaRecorte: 'Crase (eixo do Edital nº 04/2024; Dica 22 — preposições).',
      enunciado: 'Assinale a frase em que o sinal indicativo de crase está corretamente empregado:',
      alternativas: [
        'Chegou à recepção às 8h.',
        'Assistiu a aula pela manhã.',
        'Obedeceu à ordens do chefe.',
        'Entregou o relatório a chefia imediata.',
        'Ela é alérgica a lactose desde criança.',
      ],
      correta: 0,
      explicacao: 'Gabarito: A. Há fusão da preposição “a” (exigida por “chegar a”) com o artigo definido feminino “a” em “a recepção” → “à recepção”; e “às 8h” porque hora determinada com artigo leva crase. Em B falta a crase (“à aula”, verbo assistir no sentido de presenciar); em C o verbo concorda com “às ordens”; em D falta “à chefia”. A crase é a fusão a + a(s), nunca antes de verbo ou palavra masculina (salvo exceções como “à moda de”).',
    },
    {
      id: 'q24', origem: 'triagem', origemLabel: 'Triagem das apostilas • elaborada p/ estudo', modulo: 'm1', moduloNome: 'Língua Portuguesa',
      notaRecorte: 'Vozes verbais (Dica 27 Memoriza.aí).',
      enunciado: 'A frase “Contrataram-se novos assistentes” está na voz passiva sintética. Assinale sua conversão correta para a voz passiva analítica:',
      alternativas: [
        'Novos assistentes contrataram-se.',
        'Novos assistentes foram contratados.',
        'A empresa contratou novos assistentes.',
        'Novos assistentes se contrataram a si mesmos.',
        'Foram-se contratados novos assistentes pela empresa que os admitiu.',
      ],
      correta: 1,
      explicacao: 'Gabarito: B. Na passiva sintética, o “se” apassivador (pronome apassivador) faz o objeto direto (“novos assistentes”) virar sujeito paciente, com o verbo no mesmo tempo/modo. Na analítica: sujeito paciente + auxiliar “ser” flexionado + particípio (“foram contratados”). A alternativa C volta à voz ativa e inventa um sujeito.',
    },
    {
      id: 'q25', origem: 'triagem', origemLabel: 'Triagem das apostilas • elaborada p/ estudo', modulo: 'm1', moduloNome: 'Língua Portuguesa',
      notaRecorte: 'Concordância verbal (Dica 29; núcleo do sujeito).',
      enunciado: 'Assinale a frase em que a concordância verbal está correta:',
      alternativas: [
        'Havia muitos prontuários na triagem.',
        'Houveram muitos prontuários na triagem.',
        'Os dados e a análise foi concluída ontem.',
        'A equipe dos hospitais federais exigiram reforço.',
        'Fazem dez anos que o sistema foi implantado.',
      ],
      correta: 0,
      explicacao: 'Gabarito: A. O verbo “haver” com sentido de “existir” é impessoal: fica na 3ª pessoa do singular (“havia”), assim como “fazer” indicando tempo decorrido (“faz dez anos”). Em D, quem exige é “a equipe” (singular), não “os hospitais”; em C, sujeito composto pede plural.',
    },
    {
      id: 'q26', origem: 'triagem', origemLabel: 'Triagem das apostilas • elaborada p/ estudo', modulo: 'm1', moduloNome: 'Língua Portuguesa',
      notaRecorte: 'Regência verbal: assistir/obedecer (VTDI) — pegadinha clássica FGV.',
      enunciado: 'Assinale a frase com a regência correta dos verbos “assistir” (presenciar) e “obedecer”:',
      alternativas: [
        'Assistiu a reunião e obedeceu as normas.',
        'Assistiu à reunião e obedeceu as normas.',
        'Assistiu a reunião e obedeceu às normas.',
        'Assistiu à reunião e obedeceu às normas.',
        'Assistiu às reunião e obedeceu às normas.',
      ],
      correta: 3,
      explicacao: 'Gabarito: D. “Assistir” no sentido de presenciar é verbo transitivo indireto: pede preposição “a” + artigo “a reunião” → “à reunião”. “Obedecer” também é VTDI: “obedecer às normas” (a + as). Sem o artigo, nas duas construções, o sentido muda ou a frase fica incorreta.',
    },

    // ---------- RLM e Informática (m2) ----------
    {
      id: 'q27', origem: 'triagem', origemLabel: 'Triagem das apostilas • elaborada p/ estudo', modulo: 'm2', moduloNome: 'RLM e Informática',
      notaRecorte: 'Lógica proposicional: negação da condicional — regra do “Mané” (Aula 02).',
      enunciado: 'Sejam P = “o servidor é efetivo” e Q = “o servidor presta contas”. A negação da proposição “Se P, então Q” é:',
      alternativas: [
        'Se não P, então não Q.',
        'P e não Q.',
        'Não P ou não Q.',
        'Não P e Q.',
        'Se Q, então P.',
      ],
      correta: 1,
      explicacao: 'Gabarito: B. A condicional P→Q só é falsa quando P é verdadeira e Q é falsa (“Vera Fischer”). Sua negação mantém a 1ª parte e nega a 2ª: P ∧ ¬Q (regra do “Mané”). Diferente é a equivalência contrapositiva ¬Q→¬P, que preserva o valor lógico.',
    },
    {
      id: 'q28', origem: 'triagem', origemLabel: 'Triagem das apostilas • elaborada p/ estudo', modulo: 'm2', moduloNome: 'RLM e Informática',
      notaRecorte: 'Conjuntos e intersecção (Dica 33) — aplicação hospitalar.',
      enunciado: 'Em um HUF, 70 servidores usam o prontuário eletrônico, 50 usam a planilha de leitos e 20 usam ambos. Quantos servidores distintos usam pelo menos um dos dois recursos?',
      alternativas: ['120', '100', '90', '140', '70'],
      correta: 1,
      explicacao: 'Gabarito: B. Pela fórmula da união com intersecção: n(A∪B) = n(A) + n(B) − n(A∩B) = 70 + 50 − 20 = 100. Somar 70+50 contaria os 20 que usam ambos duas vezes.',
    },
    {
      id: 'q29', origem: 'triagem', origemLabel: 'Triagem das apostilas • elaborada p/ estudo', modulo: 'm2', moduloNome: 'RLM e Informática',
      notaRecorte: 'Porcentagem sucessiva (Dica 32): multiplicam-se os fatores, não somam-se.',
      enunciado: 'O preço de um equipamento de informática sofreu aumento de 10% em janeiro e, em fevereiro, desconto de 10% sobre o novo preço. Em relação ao preço inicial, o valor final ficou:',
      alternativas: [
        'Igual ao inicial.',
        '1% acima do inicial.',
        '1% abaixo do inicial.',
        '10% abaixo do inicial.',
        '20% abaixo do inicial.',
      ],
      correta: 2,
      explicacao: 'Gabarito: C. Aumentos/descontos sucessivos multiplicam fatores: 1,10 × 0,90 = 0,99. O preço final é 99% do inicial — queda líquida de 1%, e não retorno ao valor original.',
    },
    {
      id: 'q30', origem: 'triagem', origemLabel: 'Triagem das apostilas • elaborada p/ estudo', modulo: 'm2', moduloNome: 'RLM e Informática',
      notaRecorte: 'Regra de três inversamente proporcional (Dica 34).',
      enunciado: 'Quatro assistentes arquivam 240 processos em 6 horas, trabalhando no mesmo ritmo. Mantido o ritmo, seis assistentes arquivam os mesmos 240 processos em:',
      alternativas: ['9 horas', '6 horas', '4 horas', '3 horas', '8 horas'],
      correta: 2,
      explicacao: 'Gabarito: C. Grandezas inversamente proporcionais: mais pessoas → menos tempo, invertendo uma razão. 4×6 = 6×t → t = 4 horas. (Se fossem 6 assistentes para o dobro de processos no mesmo tempo, aí sim seria direta.)',
    },
    {
      id: 'q31', origem: 'triagem', origemLabel: 'Triagem das apostilas • elaborada p/ estudo', modulo: 'm2', moduloNome: 'RLM e Informática',
      notaRecorte: 'Equação do 2º grau/Bhaskara (Dica 31).',
      enunciado: 'As raízes da equação x² − 5x + 6 = 0 são:',
      alternativas: [
        '1 e 6',
        '2 e 3',
        '−2 e −3',
        '5 e 6',
        '−1 e −6',
      ],
      correta: 1,
      explicacao: 'Gabarito: B. Δ = (−5)² − 4·1·6 = 1; x = (5 ± 1)/2 → 3 e 2. Conferência rápida: soma das raízes = −b/a = 5 e produto = c/a = 6 (2×3=6; 2+3=5).',
    },
    {
      id: 'q32', origem: 'triagem', origemLabel: 'Triagem das apostilas • elaborada p/ estudo', modulo: 'm2', moduloNome: 'RLM e Informática',
      notaRecorte: 'Windows: arrastar entre unidades (Dica 40/Aula 02).',
      enunciado: 'Ao arrastar um arquivo de uma pasta do disco C: para um pendrive (D:), o padrão do Windows é copiar. Para forçar a movimentação (mover) nesse arrastar, o usuário deve manter pressionada a tecla:',
      alternativas: ['Ctrl', 'Shift', 'Alt', 'Win', 'Tab'],
      correta: 1,
      explicacao: 'Gabarito: B. Dentro da mesma unidade, arrastar move por padrão; entre unidades diferentes, copia. Mantendo Shift força-se mover; mantendo Ctrl força-se copiar. Isso complementa o Ctrl+X/Ctrl+V: o recorte só exclui a origem após a colagem bem-sucedida.',
    },
    {
      id: 'q33', origem: 'triagem', origemLabel: 'Triagem das apostilas • elaborada p/ estudo', modulo: 'm2', moduloNome: 'RLM e Informática',
      notaRecorte: 'Informática/Redes: VPN — padrão de cobrança da Apostila 2019.',
      enunciado: 'Uma VPN (Virtual Private Network) permite que o profissional, em home office:',
      alternativas: [
        'Navegue sem usar a internet, apenas por rede local.',
        'Acesse a rede privada da instituição pela internet pública por meio de um túnel criptografado.',
        'Imprima somente arquivos em PDF pela intranet.',
        'Substitua o antivírus por um protocolo de impressão.',
        'Acesse portais apenas pelo protocolo FTP sem autenticação.',
      ],
      correta: 1,
      explicacao: 'Gabarito: B. A VPN encapsula e criptografa o tráfego entre dois pontos sobre uma rede pública, como se houvesse um túnel privado — por isso filiais e teletrabalhadores acessam sistemas internos com segurança. Impressoras e portais dependem de protocolos/serviços próprios (HTTP/HTTPS), não da VPN em si.',
    },

    // ---------- Legislação EBSERH (m3) ----------
    {
      id: 'q34', origem: 'triagem', origemLabel: 'Triagem das apostilas • elaborada p/ estudo', modulo: 'm3', moduloNome: 'Legislação EBSERH',
      notaRecorte: 'Lei nº 12.550/2011, art. 5º (texto oficial, Planalto). Tema das Dicas 13–14.',
      enunciado: 'Nos termos do art. 5º da Lei nº 12.550/2011, a licitação para a contratação da EBSERH pela administração pública, para realizar atividades relacionadas ao seu objeto social:',
      alternativas: [
        'É exigida em todas as hipóteses, sem exceções.',
        'É dispensada.',
        'Só é dispensada para compras de pequeno valor.',
        'Depende de autorização do Ministério da Saúde em cada caso.',
        'É substituída por concurso público de empresas.',
      ],
      correta: 1,
      explicacao: 'Gabarito: B. O art. 5º é direto: “É dispensada a licitação para a contratação da EBSERH pela administração pública para realizar atividades relacionadas ao seu objeto social.” Pegadinha: a dispensa é da contratação da Ebserh/HU Brasil pelo poder público — não libera as compras e contratações que a própria empresa faz (aí vale a Lei nº 13.303/2016).',
    },
    {
      id: 'q35', origem: 'triagem', origemLabel: 'Triagem das apostilas • elaborada p/ estudo', modulo: 'm3', moduloNome: 'Legislação EBSERH',
      notaRecorte: 'Lei nº 12.550/2011, art. 6º, § 1º (contrato com IFES).',
      enunciado: 'O contrato entre a EBSERH e a instituição federal de ensino (art. 6º da Lei nº 12.550/2011) deve prever, entre outros itens, EXCETO:',
      alternativas: [
        'As obrigações dos signatários.',
        'Metas de desempenho, indicadores e prazos de execução.',
        'A sistemática de acompanhamento e avaliação, com critérios objetivos.',
        'A ausência de divulgação do contrato nos sítios da EBSERH e da entidade contratante.',
        'Que a avaliação de resultados seja usada para aprimoramento de pessoal e melhorias estratégicas.',
      ],
      correta: 3,
      explicacao: 'Gabarito: D. O art. 6º, §2º, manda dar “ampla divulgação” ao contrato nos sítios da Ebserh e da contratante na internet — justamente o oposto da alternativa D. Os itens das demais alternativas reproduzem o §1º do art. 6º.',
    },
    {
      id: 'q36', origem: 'triagem', origemLabel: 'Triagem das apostilas • elaborada p/ estudo', modulo: 'm3', moduloNome: 'Legislação EBSERH',
      notaRecorte: 'Lei nº 12.550/2011, art. 8º (fontes de recursos; Dica 16).',
      enunciado: 'Constituem recursos da EBSERH, nos termos do art. 8º da Lei nº 12.550/2011, EXCETO:',
      alternativas: [
        'Recursos de dotações consignadas no orçamento da União.',
        'Receitas da prestação de serviços compreendidos em seu objeto.',
        'Receitas de aplicações financeiras e direitos patrimoniais.',
        'Doações, legados e subvenções de pessoas públicas ou privadas.',
        'Tarifas cobradas diretamente do paciente pelo atendimento ambulatorial no SUS.',
      ],
      correta: 4,
      explicacao: 'Gabarito: E. A assistência no SUS é gratuita (art. 3º): não há tarifa direta ao paciente do SUS. O ressarcimento previsto no art. 3º, §3º, é de despesas com beneficiários de planos privados de saúde (operadoras), na forma da Lei nº 9.656/1998 — diferente de cobrar o usuário do SUS. As demais fontes constam do art. 8º, I a IV.',
    },
    {
      id: 'q37', origem: 'triagem', origemLabel: 'Triagem das apostilas • elaborada p/ estudo', modulo: 'm3', moduloNome: 'Legislação EBSERH',
      notaRecorte: 'Lei nº 12.550/2011, art. 10 (regime de pessoal CLT).',
      enunciado: 'Sobre o regime de pessoal permanente da EBSERH (art. 10 da Lei nº 12.550/2011), assinale a afirmativa correta:',
      alternativas: [
        'Os empregados são estatutários, regidos pela Lei nº 8.112/1990.',
        'O regime é o da CLT, condicionada a contratação à prévia aprovação em concurso público de provas ou de provas e títulos.',
        'A contratação é de livre nomeação pela Diretoria, sem concurso.',
        'O regime é o da CLT, mas o concurso é facultativo para cargos administrativos.',
        'Os empregados têm o mesmo regime dos servidores docentes das IFES.',
      ],
      correta: 1,
      explicacao: 'Gabarito: B. O art. 10 fixa o regime “celetista” (CLT e legislação complementar) com contratação condicionada a concurso de provas ou provas e títulos. É a distinção clássica em relação à Lei nº 8.112/90: aquela vale como referência comparativa nas apostilas, não como regime dos empregados da Ebserh/HU Brasil.',
    },
    {
      id: 'q38', origem: 'triagem', origemLabel: 'Triagem das apostilas • elaborada p/ estudo', modulo: 'm3', moduloNome: 'Legislação EBSERH',
      notaRecorte: 'Lei nº 12.550/2011, arts. 7º e 13º (cessão de servidores e bens).',
      enunciado: 'Assinale a alternativa correta sobre as cessões previstas na Lei nº 12.550/2011:',
      alternativas: [
        'O servidor cedido à EBSERH perde os direitos e vantagens do órgão de origem.',
        'Os bens cedidos pela IFES são incorporados definitivamente ao patrimônio da EBSERH.',
        'Servidores efetivos da instituição de ensino que exerçam atividades do objeto da EBSERH podem ser cedidos, assegurados os direitos da origem; os bens cedidos devem ser devolvidos ao término do contrato.',
        'A cessão de bens dispensa contrato entre a EBSERH e a instituição de ensino.',
        'A cessão de servidores depende de concurso público específico na EBSERH.',
      ],
      correta: 2,
      explicacao: 'Gabarito: C. O art. 7º permite a cessão de servidores em exercício na IFE/congênere que atuam em atividades relacionadas ao objeto da EBSERH, “assegurados os direitos e vantagens” do órgão de origem (§1º). O art. 13º autoriza a cessão de bens e direitos necessários ao contrato, com devolução ao término (parágrafo único).',
    },

    // ---------- SUS (m4) ----------
    {
      id: 'q39', origem: 'triagem', origemLabel: 'Triagem das apostilas • elaborada p/ estudo', modulo: 'm4', moduloNome: 'SUS e Políticas de Saúde',
      notaRecorte: 'CF/88, art. 198 — diretrizes do SUS (Aula 04).',
      enunciado: 'São diretrizes constitucionais do SUS (CF, art. 198), EXCETO:',
      alternativas: [
        'Descentralização, com direção única em cada esfera de governo.',
        'Atendimento integral, com prioridade para as atividades preventivas.',
        'Participação da comunidade.',
        'Centralização das decisões na esfera federal, sem direção única estadual ou municipal.',
        'Organização pública e privada constituindo um sistema único em todo o território nacional.',
      ],
      correta: 3,
      explicacao: 'Gabarito: D. A diretriz é descentralização com direção única em cada esfera (União, Estado ou Município comanda no seu nível, de forma articulada), não centralização. Os arts. 196 a 198 estruturam o SUS como rede regionalizada e hierarquizada sob aquelas três diretrizes.',
    },
    {
      id: 'q40', origem: 'triagem', origemLabel: 'Triagem das apostilas • elaborada p/ estudo', modulo: 'm4', moduloNome: 'SUS e Políticas de Saúde',
      notaRecorte: 'Lei nº 8.080/1990 — princípios doutrinários × organizativos.',
      enunciado: 'Na Lei nº 8.080/1990, NÃO é considerado princípio doutrinário do SUS:',
      alternativas: ['Universalidade', 'Equidade', 'Integralidade', 'Hierarquização', 'Igualdade da assistência sem privilégios'],
      correta: 3,
      explicacao: 'Gabarito: D. Os princípios doutrinários (os “porquês” do SUS) são universalidade, integralidade e equidade (com igualdade de assistência sem privilégios como expressão da universalidade). Descentralização, regionalização e hierarquização são princípios organizativos — dizem “como” o sistema se estrutura.',
    },
    {
      id: 'q41', origem: 'triagem', origemLabel: 'Triagem das apostilas • elaborada p/ estudo', modulo: 'm4', moduloNome: 'SUS e Políticas de Saúde',
      notaRecorte: 'Participação social: Lei nº 8.142/1990 e Res. CNS nº 453/2012 (Aula 04/flashcards).',
      enunciado: 'Sobre as instâncias colegiadas de participação social no SUS, assinale a alternativa correta:',
      alternativas: [
        'Os Conselhos de Saúde se reúnem a cada quatro anos e as Conferências são permanentes e deliberativas.',
        'As Conferências de Saúde ocorrem a cada quatro anos para avaliar a situação de saúde e propor diretrizes; os Conselhos são permanentes e deliberativos, com composição paritária (50% usuários, 25% trabalhadores, 25% gestores/prestadores).',
        'A participação social se limita a votar em eleições gerais para cargos do Executivo.',
        'Os Conselhos de Saúde são órgãos apenas consultivos, sem poder deliberativo.',
        'As Conferências decidem o orçamento municipal de saúde sem os Conselhos.',
      ],
      correta: 1,
      explicacao: 'Gabarito: B. É a distinção que mais cai: Conferência = evento quadrienal de avaliação/proposição de diretrizes; Conselho = instância permanente e deliberativa (inclusive sobre estratégias e controle da execução), com paridade de usuários. A Lei nº 8.142/1990 institui as duas formas de participação da comunidade.',
    },
    {
      id: 'q42', origem: 'triagem', origemLabel: 'Triagem das apostilas • elaborada p/ estudo', modulo: 'm4', moduloNome: 'SUS e Políticas de Saúde',
      notaRecorte: 'Decreto nº 7.508/2011 — Região de Saúde.',
      enunciado: 'Pelo Decreto nº 7.508/2011, a Região de Saúde deve ter, no mínimo, os seguintes serviços, EXCETO:',
      alternativas: [
        'Atenção primária.',
        'Atenção de urgência e emergência.',
        'Atenção psicossocial.',
        'Atenção ambulatorial especializada e hospitalar.',
        'Rede exclusivamente comercial de farmácias conveniadas.',
      ],
      correta: 4,
      explicacao: 'Gabarito: E. O art. 5º do Decreto nº 7.508/2011 lista como mínimos: atenção primária, urgência/emergência, atenção psicossocial, atenção ambulatorial especializada e hospitalar e vigilância em saúde — pensados de forma integrada e articulada entre municípios da região. Farmácias comerciais não são serviço mínimo da Região de Saúde.',
    },
    {
      id: 'q43', origem: 'triagem', origemLabel: 'Triagem das apostilas • elaborada p/ estudo', modulo: 'm4', moduloNome: 'SUS e Políticas de Saúde',
      notaRecorte: 'RDC nº 36/2013 e PNSP — segurança do paciente (Aula 04).',
      enunciado: 'A RDC nº 36/2013 (Anvisa) institui ações para a segurança do paciente nos serviços de saúde. Nela se destacam:',
      alternativas: [
        'A dispensa de notificação de eventos adversos em hospitais.',
        'A criação dos Núcleos de Segurança do Paciente (NSP) e a notificação de eventos adversos.',
        'A substituição do prontuário por fichas pessoais dos profissionais.',
        'A proibição de planos de segurança do paciente em hospitais.',
        'A transferência integral da vigilância sanitária para as operadoras de planos de saúde.',
      ],
      correta: 1,
      explicacao: 'Gabarito: B. A RDC nº 36/2013 institui a Política Nacional de Segurança do Paciente (PNSP) nos serviços de saúde: exige NSP, plano de segurança, notificação de incidentes/eventos adversos e ações de prevenção de danos (ex.: cirurgia segura, higiene das mãos, identificação do paciente).',
    },
    {
      id: 'q44', origem: 'triagem', origemLabel: 'Triagem das apostilas • elaborada p/ estudo', modulo: 'm4', moduloNome: 'SUS e Políticas de Saúde',
      notaRecorte: 'Lei Complementar nº 141/2012 — percentuais mínimos em ASPS.',
      enunciado: 'Pela Lei Complementar nº 141/2012, os percentuais mínimos de aplicação em Ações e Serviços Públicos de Saúde (ASPS) são:',
      alternativas: [
        'Municípios: 12% — Estados/DF: 15%.',
        'Municípios: 15% — Estados/DF: 12%.',
        'União: 15% — Municípios: 12% — Estados: 10%.',
        'Municípios: 25% — Estados/DF: 25%.',
        'Todos os entes: 10% da receita corrente líquida.',
      ],
      correta: 1,
      explicacao: 'Gabarito: B. A LC nº 141/2012 define ASPS e fixa os mínimos: Municípios 15% e Estados/DF 12% (a União segue regra própria de financiamento). Trocar os percentuais é pegadinha frequente — associei: “município cuida da ponta, 15; estado articula, 12”.',
    },

    // ---------- Administração Pública / Direito Adm. (m5) ----------
    {
      id: 'q45', origem: 'triagem', origemLabel: 'Triagem das apostilas • elaborada p/ estudo', modulo: 'm5', moduloNome: 'Adm. Pública e Direito Adm.',
      notaRecorte: 'Abordagem Neoclássica (Aula 05 — excerto literal da Apostila Opção).',
      enunciado: 'Sobre a Abordagem Neoclássica da Administração, assinale a alternativa correta:',
      alternativas: [
        'Ela abandona por completo o planejamento, pois o considera burocrático.',
        'Sua base operacional é o PODC (Planejar, Organizar, Dirigir e Controlar), com ênfase em metas/resultados e incorporação de funções humanas como motivação, liderança e comunicação.',
        'Ela se caracteriza pelo isolamento das organizações em relação ao ambiente.',
        'Ela nega qualquer relação com a Teoria Clássica, surgindo como ruptura total.',
        'Ela dispensa princípios universais e trabalha apenas com intuição.',
      ],
      correta: 1,
      explicacao: 'Gabarito: B. A Neoclássica (início dos anos 1950) remodela a Teoria Clássica: mantém a preocupação com objetivos e resultados (PODC), princípios universais com ênfase prática, visão flexível/interativa com o ambiente e o ecletismo — absorvendo contribuições de várias teorias, inclusive as humanísticas (motivação, liderança, comunicação).',
    },
    {
      id: 'q46', origem: 'triagem', origemLabel: 'Triagem das apostilas • elaborada p/ estudo', modulo: 'm5', moduloNome: 'Adm. Pública e Direito Adm.',
      notaRecorte: 'Entidades paraestatais — 13 traços (Aula 05/flashcards).',
      enunciado: 'Sobre as Entidades Paraestatais (entes de colaboração), assinale a alternativa correta:',
      alternativas: [
        'Precisam realizar concurso público e estão dispensadas de licitar.',
        'Não precisam realizar concurso público, mas precisam licitar (em procedimento simplificado); seus empregados são celetistas, aplicando-se-lhes as normas de improbidade (Lei nº 8.429/1992).',
        'São pessoas jurídicas de direito público criadas diretamente pela União.',
        'Prestam serviço público estrito a toda a sociedade, com dirigentes nomeados pelo Presidente.',
        'São financiadas exclusivamente por emendas parlamentares.',
      ],
      correta: 1,
      explicacao: 'Gabarito: B. Esse é o núcleo cobrado: pessoa jurídica de direito privado, sem fins lucrativos, instituída por particulares com autorização legislativa; presta serviço de utilidade pública a grupos restritos com fomento/controle estatal; não faz concurso (dirigentes por procedimento interno), mas licita de forma simplificada; empregados CLT, com incidência da Lei de Improbidade.',
    },
    {
      id: 'q47', origem: 'triagem', origemLabel: 'Triagem das apostilas • elaborada p/ estudo', modulo: 'm5', moduloNome: 'Adm. Pública e Direito Adm.',
      notaRecorte: 'Orçamento público: PPA × LDO × LOA (CF, art. 165; Aula 05).',
      enunciado: 'Instrumento anual que estima receitas e fixa despesas (orçamentos fiscal, da seguridade social e de investimento das estatais) é a:',
      alternativas: ['PPA', 'LDO', 'LOA', 'RREO', 'RGF'],
      correta: 2,
      explicacao: 'Gabarito: C. LOA = Lei Orçamentária Anual (CF, art. 165, §5º). Não confundir: PPA é quadrienal (diretrizes/objetivos/metas); LDO é anual e orienta a elaboração da LOA; RREO é bimestral e RGF quadrimestral (relatórios da LRF, LC nº 101/2000).',
    },
    {
      id: 'q48', origem: 'triagem', origemLabel: 'Triagem das apostilas • elaborada p/ estudo', modulo: 'm5', moduloNome: 'Adm. Pública e Direito Adm.',
      notaRecorte: 'Lei nº 14.133/2021 — modalidades de licitação vigentes.',
      enunciado: 'Nos termos da Lei nº 14.133/2021, NÃO constitui modalidade de licitação:',
      alternativas: ['Concorrência', 'Pregão', 'Diálogo competitivo', 'Tomada de preços', 'Leilão'],
      correta: 3,
      explicacao: 'Gabarito: D. A nova Lei de Licitações manteve cinco modalidades — concorrência, concurso, leilão, pregão e diálogo competitivo (art. 28). “Tomada de preços” e “convite” eram da Lei nº 8.666/1993 e não existem mais na Lei nº 14.133/2021 — pegadinha clássica.',
    },
    {
      id: 'q49', origem: 'triagem', origemLabel: 'Triagem das apostilas • elaborada p/ estudo', modulo: 'm5', moduloNome: 'Adm. Pública e Direito Adm.',
      notaRecorte: 'Improbidade: dolo após a Lei nº 14.230/2021 (Memorex, questão-exemplo sobre a Lei nº 8.429/1992).',
      enunciado: 'Após a Lei nº 14.230/2021, a configuração do ato de improbidade administrativa pressupõe:',
      alternativas: [
        'Ação ou omissão culposa (negligência) com prejuízo ao erário.',
        'Responsabilidade objetiva do agente, independentemente de sua conduta.',
        'Dolo — vontade livre e consciente de alcançar o resultado ilícito tipificado nos arts. 9º, 10 ou 11 da Lei nº 8.429/1992.',
        'Prévia condenação penal do agente para que haja improbidade.',
        'Ato meramente voluntário, ainda que sem desvio de finalidade ilícita.',
      ],
      correta: 2,
      explicacao: 'Gabarito: C. A Lei nº 14.230/2021 redefiniu o elemento subjetivo: dolo é “a vontade livre e consciente de alcançar o resultado ilícito tipificado” (art. 1º, §2º, da Lei nº 8.429/1992, com a nova redação), não bastando a voluntariedade. Culpa, em regra, deixou de configurar improbidade.',
    },
    {
      id: 'q50', origem: 'triagem', origemLabel: 'Triagem das apostilas • elaborada p/ estudo', modulo: 'm5', moduloNome: 'Adm. Pública e Direito Adm.',
      notaRecorte: 'Arquivologia: Tabela de Temporalidade (Conhec. Específicos, Aula 05).',
      enunciado: 'Na arquivologia, a Tabela de Temporalidade de documentos tem por finalidade:',
      alternativas: [
        'Definir o salário dos arquivistas por tempo de serviço.',
        'Estabelecer prazos de guarda nas fases corrente e intermediária e a destinação final (eliminação ou guarda permanente) dos documentos.',
        'Organizar os servidores em escala de plantão.',
        'Substituir o protocolo de recebimento e expedição.',
        'Fixar o preço de venda de documentos históricos.',
      ],
      correta: 1,
      explicacao: 'Gabarito: B. A Tabela de Temporalidade (instrumento de gestão arquivística, no âmbito da Lei nº 8.159/1991) define, por tipo documental, os prazos de guarda no arquivo corrente e intermediário e a destinação: eliminação controlada ou recolhimento ao arquivo permanente. Ela não substitui o protocolo (recebimento, registro, distribuição, tramitação, expedição).',
    },
    {
      id: 'q51', origem: 'triagem', origemLabel: 'Triagem das apostilas • elaborada p/ estudo', modulo: 'm5', moduloNome: 'Adm. Pública e Direito Adm.',
      notaRecorte: 'CF, art. 37, III — validade do concurso (Aula 05).',
      enunciado: 'A validade do concurso público, nos termos do art. 37, III, da Constituição Federal, é de até:',
      alternativas: [
        'Um ano, improrrogável.',
        'Dois anos, prorrogável uma vez por igual período.',
        'Quatro anos, prorrogáveis sucessivamente.',
        'Cinco anos, sem prorrogação.',
        'Prazo indeterminado, enquanto houver cadastro de reserva.',
      ],
      correta: 1,
      explicacao: 'Gabarito: B. Regra literal do art. 37, III: validade de até dois anos, prorrogável uma vez por igual período. Dentro do prazo, quem foi aprovado tem prioridade de convocação sobre novos concursados para o mesmo cargo. Para a Ebserh, os editais trazem prazos próprios respeitando esse teto constitucional.',
    },
    {
      id: 'q52', origem: 'triagem', origemLabel: 'Triagem das apostilas • elaborada p/ estudo', modulo: 'm5', moduloNome: 'Adm. Pública e Direito Adm.',
      notaRecorte: 'Qualidade: Ciclo PDCA (Conhec. Específicos — melhoria de processos).',
      enunciado: 'No Ciclo PDCA (Plan–Do–Check–Act), a etapa “Check” (Verificar) corresponde a:',
      alternativas: [
        'Definir metas e métodos antes de executar.',
        'Executar o plano colocando-o em prática.',
        'Verificar se os resultados da execução estão conforme o planejado, identificando desvios.',
        'Padronizar definitivamente o processo sem novas medições.',
        'Contratar auditoria externa independente.',
      ],
      correta: 2,
      explicacao: 'Gabarito: C. PDCA: Plan (planejar metas/métodos) → Do (executar) → Check (verificar resultados e comparar com as metas, detectando desvios) → Act (agir corretivamente/padronizar). Sem o “Check” com indicadores, o ciclo vira apenas intenção — por isso a gestão por resultados da Ebserh/HU Brasil (metas e indicadores nos contratos) combina tanto com o PDCA.',
    },
  ],
};
