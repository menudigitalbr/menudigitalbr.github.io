/* Grupo Mult · Motor do inventário
   Lê a planilha do Saurus, separa por loja, organiza em corredores e tipos, limpa os nomes,
   junta variações (tamanho, cor, volume...) e aponta o que precisa de conferência.
   O mesmo arquivo roda no site, no painel (importação) e no computador (Node). */
(function (raiz, fab) {
  if (typeof module === 'object' && module.exports) module.exports = fab();
  else raiz.MOTOR = fab();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ------------------------------------------------------------------ 1. Estrutura das lojas */
  // Para mudar um corredor de loja, troque o campo "loja". Os tipos vão junto.
  var DEPTOS = [
    { id: 'limpeza',     loja: 'multclean', nome: 'Produtos de limpeza',      curto: 'Limpeza',      icone: 'spray',     foto: 'espuma-limpadora-azulim' },
    { id: 'utensilios',  loja: 'multclean', nome: 'Utensílios de limpeza',    curto: 'Utensílios',   icone: 'vassoura',  foto: 'balde-mop-360' },
    { id: 'papeis',      loja: 'multclean', nome: 'Papel higiênico e toalha', curto: 'Papéis',       icone: 'rolo',      foto: 'papel-higienico-rolao-start' },
    { id: 'lixo',        loja: 'multclean', nome: 'Lixeiras e sacos de lixo', curto: 'Lixo',         icone: 'lixeira',   foto: 'lixeira-pedal-bralimpia' },
    { id: 'dispensers',  loja: 'multclean', nome: 'Dispensers e saboneteiras', curto: 'Dispensers',  icone: 'dispenser', foto: 'dispenser-sabonete-espuma' },
    { id: 'aromas',      loja: 'multclean', nome: 'Aromas e odorizadores',    curto: 'Aromas',       icone: 'aroma' },
    { id: 'maquinas',    loja: 'multclean', nome: 'Máquinas e acessórios',    curto: 'Máquinas',     icone: 'maquina',   foto: 'enceradeira-industrial-cl-plus' },
    { id: 'higiene',     loja: 'multclean', nome: 'Higiene pessoal',          curto: 'Higiene',      icone: 'sabonete' },
    { id: 'casa',        loja: 'multclean', nome: 'Cozinha e casa',           curto: 'Cozinha e casa', icone: 'panela' },
    { id: 'copa',        loja: 'multclean', nome: 'Café, copa e escritório',  curto: 'Copa',         icone: 'cafe' },
    { id: 'outros',      loja: 'multclean', nome: 'Outros produtos',          curto: 'Outros',       icone: 'caixa' },

    { id: 'luvas-desc',  loja: 'multseg',   nome: 'Luvas descartáveis',       curto: 'Luvas descartáveis', icone: 'luva', foto: 'luva-procedimento-descarpack' },
    { id: 'luvas-prot',  loja: 'multseg',   nome: 'Luvas de proteção',        curto: 'Luvas de proteção', icone: 'luva2', foto: 'luva-latex-top-sanro' },
    { id: 'respiratoria', loja: 'multseg',  nome: 'Máscaras e respiradores',  curto: 'Máscaras',     icone: 'mascara',   foto: 'respirador-dobravel-3m' },
    { id: 'vestimentas', loja: 'multseg',   nome: 'Toucas, aventais e vestimentas', curto: 'Vestimentas', icone: 'touca', foto: 'touca-descartavel-descarpack' },
    { id: 'descartaveis', loja: 'multseg', nome: 'Descartáveis e embalagens', curto: 'Descartáveis', icone: 'copo' },
    { id: 'calcados',    loja: 'multseg',   nome: 'Calçados de segurança',    curto: 'Calçados',     icone: 'bota' },
    { id: 'cabeca',      loja: 'multseg',   nome: 'Olhos, ouvidos e cabeça',  curto: 'Olhos e ouvidos', icone: 'oculos', foto: 'oculos-virtua-3m' },
    { id: 'sinalizacao', loja: 'multseg',   nome: 'Sinalização',              curto: 'Sinalização',  icone: 'cone' },
    { id: 'ferragens',   loja: 'multseg',   nome: 'Ferragens e manutenção',   curto: 'Ferragens',    icone: 'ferramenta' },
    { id: 'hospitalar',  loja: 'multseg',   nome: 'Hospitalar e procedimentos', curto: 'Hospitalar', icone: 'cruz' }
  ];

  // [id, nome, corredor, ícone, regra]. A ORDEM IMPORTA: vale a primeira regra que combinar.
  // As regras leem o nome em maiúsculas, sem acento e sem pontuação ("P/" vira "P ").
  var T = [
    /* itens internos: nunca vão para a vitrine */
    ['interno', 'Uso interno', 'outros', 'caixa', /^(GENERICO|ALUGUEL|BASE AVULSA|TORRE SOM|MICROFONE|CALCULADORA|DILUIDOR)\b/],

    /* ---- MultSeg ---- */
    ['luva-cozinha', 'Luvas térmicas e de cozinha', 'casa', 'luva2', /^LUVA (TERMICA|SILICONE|P COZINHA)/],
    ['luva-acessorio', 'Limpeza de vidros', 'utensilios', 'vidro', /^LUVA (LAVADORA|APLICADORA|ACRILICA)/],
    ['sapatilha', 'Propés e sapatilhas', 'vestimentas', 'touca', /^(PROPE|SAPATILHA)/],
    ['luva-nitrilica', 'Nitrílica', 'luvas-desc', 'luva', /^(LUVAS? NITRILICA(?!.*(LIMPEZA|FORRO|C F |FORRADA|AZUL NOBRE TAM P$))|LUVA PROC NITRILO)/],
    ['luva-vinil', 'Vinil', 'luvas-desc', 'luva', /^LUVAS? (DE )?(VINIL|VINIFLEX)/],
    ['luva-plastica', 'Plástica e uso geral', 'luvas-desc', 'luva', /^LUVAS? (PLASTICA|DESCA|SAFEMAX USO)/],
    ['luva-procedimento', 'Látex (procedimento)', 'luvas-desc', 'luva', /^(NEW HAND|LUVAS? (PROC|LATEX (PROC|[CS] PO|MEDIX)))/],
    ['luva-nitrilica-limp', 'Nitrílica reutilizável', 'luvas-prot', 'luva2', /^LUVAS? NITRILICA/],
    ['luva-latex-limp', 'Látex multiuso e limpeza', 'luvas-prot', 'luva2', /^LUVAS? (DE )?(LATEX|MUCAMBO|RANHURADA|SUPER LATEX)/],
    ['luva-trabalho', 'Trabalho e manuseio', 'luvas-prot', 'luva2', /^LUVAS? /],
    ['respirador', 'Respiradores PFF', 'respiratoria', 'mascara', /^(RESPIRADOR|TIRANTE PARA RESP|CARTUCHO \d+ VAP|FILTRO 5N11|(MASCARA|RESPIRADOR).*(PFF|N95|RESPIRATORIA|VALV))/],
    ['mascara', 'Máscaras descartáveis', 'respiratoria', 'mascara', /^MASCARA/],
    ['touca', 'Toucas', 'vestimentas', 'touca', /^(TOUCA|BONE|PROTETOR DE BARBA)/],
    ['avental', 'Aventais', 'vestimentas', 'avental', /^AVENTAL/],
    ['vestimenta', 'Roupas de proteção', 'vestimentas', 'avental', /^(MACACAO|BLUSA|CAMISA|MANGOTE|COLETE|CAPA (DE )?CHUVA|JALECO|CONJUNTO CHUVA|CINTO ERGO|PROTECAO ERGO|PERNEIRA)/],
    ['botina', 'Botinas', 'calcados', 'bota', /^BOTINA/],
    ['bota', 'Botas', 'calcados', 'bota', /^BOTA\b/],
    ['sapato', 'Sapatos antiderrapantes', 'calcados', 'bota', /^(SAPATO|STICKY|TENIS|SAND HAV)/],
    ['oculos', 'Óculos de proteção', 'cabeca', 'oculos', /^(CGA )?OCULOS/],
    ['auricular', 'Protetores de ouvido', 'cabeca', 'fone', /^PROTETOR (AURICULAR|AUDITIVO)/],
    ['capacete', 'Capacetes e acessórios', 'cabeca', 'capacete', /^((3M )?CAPACETE|CARNEIRA|PROTETOR FACIAL|JUGULAR)/],
    ['fita-seguranca', 'Fitas de demarcação e antiderrapante', 'sinalizacao', 'fita', /^FITA (ADESIVA )?(ANT[IE]|DEMARC|DE DEMARC|ZEBRADA|REFLETIVA)/],
    ['sinalizacao', 'Placas, cones e correntes', 'sinalizacao', 'cone', /^(CONE\b|PLACA|CORRENTE (PLASTICA|PTA)|BALIZADOR|SUPORTE PARA EXTINTOR|KIT CIPA|QUADRO ACETATO)/],
    ['procedimentos', 'Procedimentos e curativos', 'hospitalar', 'cruz', /^(ABAIXADOR|ATADURA|SERINGA|ESPARADRAPO|BAND AID|CURATIVO|GEL ULTRA|GTECH|TERMOMETRO CLIN|FITA ADESIVA AUTOCLAVE|MANTA DE BORRACHA|GEL P MASSAGEM|SOLUCAO PH|KIT SOLUCAO PH|BECKER|P H \d|CAIXA P MEDIC)/],
    ['perfuro', 'Coletores de perfurocortantes', 'hospitalar', 'caixa', /^COLETOR MATERIAL/],
    ['lencol', 'Lençóis e rolos hospitalares', 'hospitalar', 'rolo', /^(LENCOL (DESC|HOSP|DE BORR)|ROLO TNT)/],

    /* ---- MultClean · aromas (antes de limpeza, por causa das marcas) ---- */
    ['mictorio', 'Telas e pastilhas sanitárias', 'aromas', 'pastilha', /(MICTORIO|^TELA (PERF|ODOR)|^PEDRA SANIT|^PASTILHA (ADES|HARPIC)|^BLOCO HARPIC|^HARPIC PAST|^DESOD(ORIZADOR)? (SANIT|PATO)|^PATO GEL ADES|^APARELHO PATO|^TOTO CHEIR|^BLOQUEADOR SANIT)/],
    ['inseticida', 'Inseticidas e repelentes', 'limpeza', 'inseto', /^(INSETICIDA|INSET |ANTI MOSQ|REPELENTE|NAFTALINA|APARELHO (E REFIL SBP|RAID|ELETRICO LIQ)|ELETROFITA|PODEROSO|ROUNDUP|REFIL (RAID|SBP)|K OTHRINE|RATICIDA|TELA P MOSQ)/],
    ['difusor', 'Difusores e essências', 'aromas', 'aroma', /^(DIFUSOR|ESSENCIA|FRASCO DIFUSOR|SACHE FOLHA|BOM AR DIFUSOR)/],
    ['aparelho-aroma', 'Aparelhos e refis automáticos', 'aromas', 'aroma', /^((BOM AR|GLADE|AIR WICK|APARELHO (BOM|GLADE)).*(APARELHO|APERELHO|FRESHMATIC|REFIL|AUTO|ELET|DIFUSOR|CLICK)|APARELHO (BOM|GLADE))/],
    ['odorizador', 'Aerossóis e odorizadores', 'aromas', 'spray', /^(ODORIZA|AROMATIZA|CAPTURADOR|GLADE|BOM AR|AIR WICK|AR GRADAVEL|INDY (ODOR|GEL)|DESODOR |NEUTRALIZADOR|ONLY ODOR|PURIF|SILICA GEL|COALA)/],

    /* ---- MultClean · limpeza ---- */
    ['agua-sanitaria', 'Água sanitária e cloro', 'limpeza', 'galao', /^(AGUA SANIT|HIPOCLORITO|CLORO|ACIDO PERAC|SUPER ALC CL|QBOA)/],
    ['alcool', 'Álcool', 'limpeza', 'frasco', /^(ALCOOL |ASSEPTGEL|GEL ALCOOL|GEL (\d+ )?ANTIS)/],
    ['sabao-po', 'Sabão em pó', 'limpeza', 'caixa', /^(SABAO PO|BRILHANTE PO|SABAO EM PO)/],
    ['sabao-liquido', 'Lava-roupas líquido', 'limpeza', 'galao', /^(SABAO LIQ|LAVA ROUPAS)/],
    ['sabao-barra', 'Sabão em barra', 'limpeza', 'barra', /^(SABAO (BARRA|QUEROSENE|DE COCO|COCO)|INDAIA)/],
    ['amaciante', 'Amaciantes', 'limpeza', 'galao', /^(AMACIANTE|BASE P AMAC|PASSE BEM|TUFF SEM PASSAR)/],
    ['tira-manchas', 'Alvejantes e tira-manchas', 'limpeza', 'caixa', /^(ALVEJANTE|VANISH|PERCARB|TIRA MANCHA|VEJA BRANQ|SUPER ALC CD$)/],
    ['desentupidor-q', 'Desentupidores químicos e soda', 'limpeza', 'frasco', /^(SODA CAUS|DIABO|DESENTUPIDOR DE PIA E)/],
    ['desinfetante', 'Desinfetantes', 'limpeza', 'galao', /^(DESINF|DESIFET|DES BAK|TOPGLIX|LYSOFORM|PATO|PINHO|HARPIC|EXALY LM)/],
    ['detergente-louca', 'Detergente e lava-louças', 'limpeza', 'frasco', /^(DET LAVA|DETERGENTE (LIQ|LIMPOL|YPE|MINUANO|NEUTRO|OESTE|MAXXY|LAVA|COCO|MACA|P LOUCA|LOUCA|TRIEL)|LIMPOL|ARGUS)/],
    ['detergente', 'Detergentes concentrados', 'limpeza', 'galao', /^(DETERGENTE|FX|SUPER ALC|NPF|GPM|METAZIL|AE \d* ?ANTIESP|CP 3000|ARCLEAN|GEL GLUE)/],
    ['desengordurante', 'Desengordurantes', 'limpeza', 'spray', /^(DESENG|DX PLUS|PASTA DESENG|LIMPADOR DESENG|LIMP CIF DESENG|VEJA DESENG|LIMPA (CHAPAS|GRELHA|FORNO)|LIMPANTE|LIMPADOR.*DESENGORD)/],
    ['limpa-vidros', 'Limpa-vidros', 'limpeza', 'spray', /^(LIMPA ?VIDROS?|LIMPADOR DE VIDROS|CIF VIDROS|VIDREX|VEJA VID|LIMPA TELAS)/],
    ['cera', 'Ceras, seladores e removedores de cera', 'limpeza', 'galao', /^(CERA (?!AUTO)|CERA AUTO BRILHO|SELADOR|SELAGOLD|IMPERGOLD|MAGICO|REMOVEDOR (DE )?CERA|BRILHO FACIL|INDY CERA|ACABAMENTO|IMPERM)/],
    ['lustra', 'Lustra-móveis e madeira', 'limpeza', 'frasco', /^(LUSTRA|OLEO DE PEROBA|BRILHA MOVEIS)/],
    ['metais', 'Limpa-alumínio, inox e metais', 'limpeza', 'frasco', /^(LIMPA ALUM|LIMPA INOX|LIMPA PRATA|BRILHA|BRILHO INOX|MAGIC BRILHO|POLIDOR|PASTA DE BRILHO)/],
    ['sapolio', 'Sapólios e saponáceos', 'limpeza', 'frasco', /^(SAPOLIO|SAPONACEO|CIF CREM|CX CIF|CIF MULTI|PASTA (CRISTAL|ROSA))/],
    ['banheiro', 'Limpeza de banheiro', 'limpeza', 'spray', /^(CIF BANH|LIMPA BOX|TIRA LIMO|VEJA (X|BANH|TIRA LIMO)|VEJA LIMPEZA PESADA X|LIMPADOR SANIT|LIMPA REJ)/],
    ['desincrustante', 'Desincrustantes e limpa-pedras', 'limpeza', 'galao', /^(DESINCRUST|LIMPA (PEDRA|CERAM|PISO|PORC)|SOLUCAO ACIDA|REMOVEDOR DE (FERR|SUJ)|TIRA FERR|VONDER LIMPADOR|LIMPADOR (DESINC|POS OBRA|PERFECTO|UPPRO ALC)|METASIL)/],
    ['tecidos', 'Carpetes, couro e tecidos', 'limpeza', 'spray', /^(LIMPA (CARPETE|TECIDO|E HIDR|ESTOF|COURO)|ESPUMA LIMPA|UMECT|PASTA UMECT)/],
    ['flotador', 'Limpador universal e flotador', 'limpeza', 'galao', /^(FLOTADOR|LIMPADOR (FLOTADOR|UNIV))/],
    ['solventes', 'Removedores e solventes', 'limpeza', 'frasco', /^(REMOVEDOR (?!ESMALTE)|REMOVEX|CP REMOV|QUEROSENE|LUZTOL|SOLVENTE|THINNER|AGUARRAS|VASELINA|LIMPA CONTATO|SILICONE AERO|LUBRIF|SUPER LUB|REVITALIZADOR)/],
    ['perfumado', 'Limpadores perfumados', 'limpeza', 'galao', /^(LIMP(ADOR)? (PERF|CASA|CASAFLOR|CONC|UPPRO|GEL)|CASA (E )?PERFUME|AJAX|VEJA PERF|FRASCO ENV|EXALY|LIMPADOR.*(PERFUM|CASA ?FLOR|FLORAL|LAVANDA)|VEJA (MISTURA|POWER))/],
    ['multiuso', 'Multiuso', 'limpeza', 'spray', /^(MULTIUSO (?!ROLO)|AZULIM|VEJA|LIMP(ADOR)? (VEJA|MULTI|AZULIM|OESTE|PERFECT|YPE|INST)|SUPER MULTI|LIMPA (LAMIN|PLACA)|LIMPADOR (?!A VAPOR))/],

    /* ---- MultClean · utensílios ---- */
    ['mop', 'Mops e refis', 'utensilios', 'mop', /(\bMOP\b|SPRAYMOP|^ARMACAO|^GARRA |^ESFREGAO UMIDO|^REFIL APLIC)/],
    ['vidros', 'Limpeza de vidros', 'utensilios', 'vidro', /^(LAVADOR (DE )?VIDRO|RASPADOR DE VIDRO|REFIL LIMPA VID|KIT (BRALIMPIA )?LIMPA VID|BRALIMPIA JG|LAMINA (DE BORR|DE SILIC)|EXTENSAO TELESC|KIT.*VIDROS|C ?RODINHO P (VID|BOX)|COMBINADO)/],
    ['raspador', 'Raspadores e lâminas', 'utensilios', 'espatula', /^(RASPADOR|MINI RASP|LAMINA (?!PARA BARB)|ESPATULA .*(ACO|CHAPA))/],
    ['rodo', 'Rodos', 'utensilios', 'rodo', /^(RODO|REFIL (BORR|DE EVA|NOVO RODO|P ?RODO|PARA RODO|RODO)|C RODINHO|PUXA E SECA)/],
    ['vassoura', 'Vassouras e escovões', 'utensilios', 'vassoura', /^(VASSOURA|VASCULHAR|VARREDEIRA|ESFREGAO|ROCA)/],
    ['escova', 'Escovas', 'utensilios', 'escova', /^(ESCOVA (?!DENTAL|DE UNHA|UNHA|PARA UNHA|DE NYLON ENC|CILIND|MANUAL ACO|DE ACO MAN)|C ESCOVA|LIMPA MESA)/],
    ['pa', 'Pás de lixo', 'utensilios', 'pa', /^PA (?!GALV)/],
    ['balde', 'Baldes', 'utensilios', 'balde', /^(BALDE|CARRO BALDE)/],
    ['carro', 'Carros funcionais e kits', 'utensilios', 'carro', /^(CARRO FUNC|BOLSA (DE VINIL|PARA CARRO)|KIT PROMO|KIT ANTIR|RODA \d* ?COMPLETA|CONJUNTO P LIMP)/],
    ['esponja', 'Esponjas', 'utensilios', 'esponja', /^(ESPONJA|BRILHUS|C LAVA CARROS|ESPIRAL MET|ESPUMA LIMPA TUDO|LAVA TUDO)/],
    ['palha-aco', 'Palha e lã de aço', 'utensilios', 'esponja', /^(PALHA|BRILLO|LA DE ACO)/],
    ['fibra', 'Fibras e discos manuais', 'utensilios', 'esponja', /^(FIBRA|SUPORTE PLASTICO PARA FIBRA|LIMPA TUDO)/],
    ['microfibra', 'Panos de microfibra', 'utensilios', 'pano', /^((C )?PANO.*MICR|TOALHA (DE MICR|MAGICA)|FLANELA MICR|C PANO MICR)/],
    ['pano', 'Panos, flanelas e estopas', 'utensilios', 'pano', /^(PANO (?!(DE )?PRATO|COPALIMPA DE PRATO|DE COPA)|SACO (XADREZ|CRU|ALG|ATOALH|ALVEJ|PANO)|FLANELA|ESTOPA|TRAPO|COPALIMPA|C PANO)/],
    ['wiper', 'Panos em rolo e wipers', 'utensilios', 'rolo', /^(PERFLEX|WIPER|OBERTECH|TOALHA (WIPER|TW|ROLO)|TOALHAS PET|ROLO (AZUL|MULTIUSO|600|[0-9X]+(CM|M) AZUL)|MULTIUSO ROLO|PCT \d* ?PANOS)/],
    ['espanador', 'Espanadores', 'utensilios', 'escova', /^ESPANADOR/],
    ['cabo', 'Cabos e suportes', 'utensilios', 'cabo', /^(CABO|EXTENSOR|SUPORTE (P VASS|PARA VASS|PLANO)|ROLO TIRA PELO)/],
    ['desentupidor', 'Desentupidores', 'utensilios', 'rodo', /^(DESENTUPIDOR|DESENUPIDOR)/],
    ['pulverizador', 'Pulverizadores e borrifadores', 'utensilios', 'spray', /^(PULVERIZ|BORRIF|GATILHO|FRASCO COM VALV)/],

    /* ---- MultClean · papéis, lixo, dispensers ---- */
    ['disp-toalha', 'Papel toalha', 'dispensers', 'dispenser', /^(DISPENSER.*(TOALHA|TOALHEIRO|AUTOCORTE|INTERF(?!.*(HIG|GUARD)))|PREMISSE DISP|TOALHEIRO|PORTA PAPEL TOALHA)/],
    ['disp-higienico', 'Papel higiênico', 'dispensers', 'dispenser', /^(DISPENSER.*(HIG|ROLAO)|SUPORTE (DUPLO )?PAPEL HIG)/],
    ['disp-sabonete', 'Sabonete e álcool', 'dispensers', 'dispenser', /^(DISPENSER.*(SABON|ESPUMA|ALCOOL|DETERG|MINI)|SABONETEIRA|PORTA SABON|PORTA DETERG|PORTA SABAO)/],
    ['disp-copos', 'Copos e guardanapos', 'dispensers', 'dispenser', /^(DISPENSER|DISPENSADOR|TUBO .*PAPACOPO|PROTETOR ASSENTO)/],
    ['sabonete-liq-prof', 'Sabonete líquido e espuma', 'higiene', 'galao', /^(SABONETE.*(LIQ|ESPUMA|5 ?L|REFIL|800|GALAO|EREMAN|CREMOSO)|SABONETE LIQ)/],
    ['saco-lixo', 'Sacos de lixo', 'lixo', 'saco', /^(SACO.*(LIXO|INFECT|HOSP)|SACO \d+ ?LT)/],
    ['coletor', 'Contentores e coleta seletiva', 'lixo', 'contentor', /^(COLETOR|CONTENTOR|CONTAINER|CONTEINER|CONJUNTO COLETA|LIXEIRA (COLETA|SELETIVA))/],
    ['lixeira', 'Lixeiras', 'lixo', 'lixeira', /^(LIXEIRA|LIXERIA|TT LIXEIRA|CESTO.*(LIXO|BASCUL|FECHADO|COM TAMPA|METAL|PLASUTIL|TAMPA)|CESTAO|LIXEIRO)/],
    ['toalha', 'Papel toalha', 'papeis', 'toalha', /^(PAPEL (TOALHA|BOBINA USER|INTERF.*TOALHA)|TOALHA INTERF)/],
    ['higienico', 'Papel higiênico', 'papeis', 'rolo', /^(PAPEL (HIG|INTERF)|PH ROLAO)/],
    ['guardanapo', 'Guardanapos e lenços', 'papeis', 'toalha', /^(GUARDANAPO|GUARD PAPEL|LENCO DE PAPEL|LENCO PAPEL)/],

    /* ---- MultClean · máquinas ---- */
    ['enceradeira', 'Enceradeiras, lavadoras e aspiradores', 'maquinas', 'maquina', /^(ENCERADEIRA|LAVADORA|ASPIRADOR|LIMPADOR A VAPOR|EXTRATORA|SECADOR GA|VAPORIZ|CONJUNTO ENCER)/],
    ['disco', 'Discos para enceradeira', 'maquinas', 'disco', /^DISCO (?!DIAM|DE CORTE|FLAP|SERRA|CORTE)/],
    ['acess-maquina', 'Acessórios para máquinas', 'maquinas', 'disco', /(ENCERADEIRA|ALLCLEAN|^SACO (COLETOR DE PO|P PO)|^FLANGE|^ESCOVA (DE NYLON ENC|CILIND|MOB|PET)|^BOMBA FX)/],

    /* ---- MultClean · descartáveis ---- */
    ['copo-desc', 'Copos descartáveis', 'descartaveis', 'copo', /^(COPOS? (DESC|COPOZAN|PP|ISOPOR|TERMOPOT|KEROCOPO|PLASTICO|PAPEL|BIODEG|TRANSP|CRISTALC|FONPLAST|ECOCOPPO|PS|\d+ ?ML|PURA CASA|BIO)|COPOZAN|TAMPA( P| PARA)?( COPO)? \d|TAMPA \d|TAMPA P COPO)/],
    ['prato-desc', 'Pratos e talheres descartáveis', 'descartaveis', 'prato', /^(PRATO (DESC|ISOPOR|RASO TERMO|FUNDO TERMO|CRISTALC)|(COLHER|GARFO|FACA).*(STRAWPLAST|PLAZAPEL|DESC|REFEIC|SOBREMESA CRISTAL|CRISTAL|FORTE)|CX (PRATO|EXT PRATO)|CX PRATOS)/],
    ['mexedor', 'Canudos, mexedores e palitos', 'descartaveis', 'canudo', /^(CANUDO|MEXEDOR|PALITO|GUARDA CANUDO|COLHER COQ)/],
    ['filme', 'Filme PVC e papel alumínio', 'descartaveis', 'rolo', /^(FILME|PAPEL (ALUM|MANTEIGA)|ROLO DE FOLHA|FOLHA DE ALUM)/],
    ['sacola', 'Sacolas e sacos plásticos', 'descartaveis', 'saco', /^(SACOLA|SACOS? PLAST|SACO (?!LAVAR|P LINGERIE)|GW FLEX|PASTA ZIP)/],
    ['embalagem', 'Embalagens, bobinas e marmitas', 'descartaveis', 'caixa', /^(EMBALAGEM|BOBINA|CAIXA MARMITEX|MARMITEX|BANDEJA ISOPOR|FITILHO|PLASTICO BOLHA|ROLO BOBINA|POTE (DESC|CRISTAL 400))/],

    /* ---- MultClean · higiene pessoal ---- */
    ['sabonete', 'Sabonete em barra', 'higiene', 'sabonete', /^(SABONETE|DOVE SAB|SAB PROTEX)/],
    ['cabelo', 'Shampoo e condicionador', 'higiene', 'frasco', /^(SHAMPOO|SH (DOVE|ELSEVE)|COND(ICIONADOR)? )/],
    ['bucal', 'Higiene bucal', 'higiene', 'escova', /^(COLGATE|FIO DENTAL|ESCOVA DENTAL|CREME DENT|ENXAG)/],
    ['algodao', 'Algodão e hastes', 'higiene', 'algodao', /^(ALGODAO|ALGODA|COTTON|HASTE)/],
    ['barbear', 'Barbear e depilação', 'higiene', 'lamina', /^(LAMINA PARA BARB|APARELHO (BARB|DE BARB|DE DEP)|PRESTOB|CORTADOR DE UNHA|GILLETTE)/],
    ['corpo', 'Cuidados pessoais', 'higiene', 'frasco', /^(ABSORV|LOCAO|PROTETOR SOLAR|LENCO UMED|ACETONA|REMOVEDOR ESM|FRALDA|DESODORANTE|ESCOVA (DE |PARA )?UNHA|3M PONJITA|BUCHA VEG|TOALHA (DE )?(BANHO|ROSTO)|SPA MAX|MASCARA CAPILAR|CREME)/],

    /* ---- MultClean · casa ---- */
    ['garrafa', 'Garrafas térmicas e squeezes', 'casa', 'garrafa', /^(GARRAFA|GFA|BULE|AMPOLA|BOTIJAO|SQUEEZE|COPO TERM|BOMBONA|JARRA INOX|MAGNUM)/],
    ['eletro', 'Eletroportáteis e balanças', 'casa', 'tomada', /^(LIQUIDIF|SANDUI|GRILL|MULTIPROC|VENTIL|BALANCA|MAQUINA DE LAV|EBULIDOR|RELOGIO|CHURRASQ|JARRA ELET|CHALEIRA ELET|BEBEDOURO|KIT ELET)/],
    ['caixa-termica', 'Caixas térmicas', 'casa', 'caixa', /^CAIXA (TERM|DE ISOPOR|ISOPOR)/],
    ['organizacao', 'Caixas e organizadores', 'casa', 'caixa', /^(CAIXA (?!DE FERR|DE LIG|ACOP|P MED)|ORGANIZADOR|CESTO|CESTA|ESTANTE|EXPOSITOR|PLASTICO PLASNEW|FRUTEIRA|CABIDE|VONDER CAIXA|CONJUNTO RETANG)/],
    ['pote', 'Potes, bacias e jarras', 'casa', 'pote', /^(POTE|BACIA|JARRA|PLASVALE BACIA|RESERVATORIO|KIT BACIAS|CONJ POTES|CONJUNTO (MANTIM|JARRA)|JOGO PLASTICO|TIGELA|TRAVESSA|ASSADEIRA|BOMBONIERE|PORTA MANT|JARRAS)/],
    ['copos-vidro', 'Copos, xícaras e canecas', 'casa', 'xicara', /^(COPOS?|CANECA|XICARAS?|TACA|CONJ (COPOS|XIC)|CONJ(UNTO)? (\d+ )?COPOS|JOGO (COPO|DE COPO|DE XIC)|PLAST CANECA)/],
    ['pratos', 'Pratos e louças', 'casa', 'prato', /^(PRATOS?|KIT CAFE)/],
    ['talheres', 'Talheres e facas', 'casa', 'talher', /^(TALHER|GARFO|FACA(?!O)|COLHER|FAQUEIRO|CONJ DE TALH|CONJUNTO COLH|JOGO NAVY|KIT (C )?.*FACAS|KIT.*CHURRASCO|CHURRASCO|AFIADOR)/],
    ['preparo', 'Utensílios de cozinha', 'casa', 'espatula', /^(ESPATULA (?!\d|LARGA|LISA|PLAST|VONDER|NOVE)|ESCUMAD|ARUBA|ESPUMADEIRA|CONCHA|PEGADOR (?!MAGN)|PENEIRA|RALADOR|SL0231|TABUA|ABRIDOR|SACA ROLHA|DESCASC|ESPREM|BATEDOR|FUNIL|KIT \d* ?BISN|PILAO|PROCESS|CORTADOR|FORMA|BISNAGA|KIT BISN|PINCEL DE SIL|BANDEJA|GALHET|SALEIRO|PALITEIRO|PORTA (CANUDO|GUARD|TEMP|SAL |MACAR|TALH|FILTRO)|ESCORREDOR|PANELA|FRIGID|FERVED|CHALEIRA|OMELET|RETA|LUPA)/],
    ['pano-prato', 'Panos de prato', 'casa', 'pano', /^PANO /],
    ['tapete', 'Tapetes e capachos', 'casa', 'tapete', /^(TAPETE|PASSADEIRA|CAPACHO)/],
    ['banheiro-casa', 'Banheiro e lavanderia', 'casa', 'banheiro', /^(ASSENTO|CAIXA ACOP|VARAL|PRENDEDOR|SUPORTE (?!PAPEL|ESC|FIX)|PORTA (ESCOVA|ROLO|SACOLA|SHAMP|HASTE)|PLASV PORTA|CONJUNTO P BANH|GANCHO|CAPA DE MAQ|CAPA PARA MAQ|SACO (LAVAR|P LING)|PILLOW|GUARDA CHUVA|LENCOL|CORTINA|PORTA)/],
    ['escada', 'Escadas', 'casa', 'escada', /^(ESCADA|BANCO ESC)/],

    /* ---- MultClean · copa e escritório ---- */
    ['cafe', 'Café, chá e açúcar', 'copa', 'cafe', /^(CAFE|CHA |ACUCAR|ADOCANTE|LINEA|ZERO CAL|SACHE DE ACU|LEITE|FILTRO (DE PAPEL|P)|U? ?COADOR|SACHE)/],
    ['doces', 'Doces, balas e chocolates', 'copa', 'doce', /^(BALA|BOMBOM|CHOC|CHOKITO|CARIBE|CHICLE|TRIDENT|TRENTO|HALLS|PASTILHA|PANETT|PACOTE SONHO)/],
    ['mercearia', 'Mercearia', 'copa', 'pote', /^(SUCO|BEB |BISC|ROSQ|AZEITE|VINAGRE|BICARB|CORANTE ALIM|CORANTE DUAS|PIPOCA)/],
    ['escritorio', 'Papelaria e escritório', 'copa', 'lapis', /^(CANETA|LAPIS|PINCEL (ATOM|MARC)|CHAMEX|COLA BAST|ELASTICO (AMAR|MERC)|LIGUINHA|FITA (ADESIVA|DUREX|SCOTCH|CREPE BRANCA)|APLICADOR DE FITA|TESOURA USO|PASTA|GRAMP)/],

    /* ---- MultSeg · ferragens (a loja confirmou em 22/12/2026) ---- */
    ['eletrica', 'Elétrica e iluminação', 'ferragens', 'tomada', /^(ADAPTADOR (?!CURTO|FEM|PARA)|BATERIA|CONECTOR FEMEA DAN|ENERGIZER|EXTENSAO|INTERRUP|LAMPADA|LANTERNA|LUMINARIA|PILHA|PINO|14050|PLUG|TE PINO|TOMADA|SOQUETE|PROTETOR P EQUIP|RESISTENCIA|FITA ISOL|CAIXA DE LIG|BENJ)/],
    ['hidraulica', 'Hidráulica e jardim', 'ferragens', 'torneira', /^(ADAPTADOR|CONECTOR|ENGATE|ESGUICHO|JOGO ESG|FERRAMENTA VONDER ESG|MANGUEIRA|MANG |LIGACAO|NIPEL|CAP |REGISTRO|SIFAO|TORNEIRA|CHUVEIRINHO|VALVULA|VEDANTE|RALINHO|RALO|TAMPAO|TAMPA PIA|TAMPA|FILTRO DE TORN|FITA VEDA|SUPORTE P MANG|CARRINHO ENR|RASTELO|TESOURA P PODA|PA GALV|FACAO|LIMA P ENX|TELA ALAMB|ANCINHO|BAINHA)/],
    ['fitas', 'Fitas, colas e selantes', 'ferragens', 'fita', /^(FITA|ADESIVO|COLA|SUPER BONDER|LOCTITE|SELANTE|ESPUMA EXP|SILICONE|VEDA|DUREPOXI|CORANTE)/],
    ['pintura', 'Pintura', 'ferragens', 'pincel', /^(TINTA|TRINCHA|PINCEL CERDA|ROLO (ESPUMA|PARA PINT|PANTEC|DE LA)|PINCEL|ESPATULA|VONDER ESP|LONA)/],
    ['ferramentas', 'Ferramentas', 'ferragens', 'ferramenta', /^(ALICATE|BITS|BROCA|JOGO DE (BROC|CHAV)|CHAVE|DISCO|ESTILETE|FURADEIRA|MARTELO|SERRA|TRENA|REGUA|CAIXA DE FERR|BOLSA ELET|ESCOVA|JOGO ESCOVAS|LAMINA|PEGADOR MAGN|FERRAMENTA|BUCHA|NIVEL)/],
    ['fixacao', 'Cadeados, abraçadeiras e fixação', 'ferragens', 'cadeado', /^(ABRAC|CADEADO|TT FER CAD|CARTELA|PARAFUSO|PREGO|CORDA|CORRENTE|ELASTICO|KIT.*FIX|ARAME)/],
    ['utilidades', 'Utilidades gerais', 'ferragens', 'caixa', /^(ISQUEIRO|FOSFORO|OLEO SINGER|CERA AUTO GRAND|CERA GRAND|NUGGET|PASSA CERA|BORRACHA|DESEMP|CAPA PARA|ESPUMA EM|CAP)/]
  ];

  // Quando nenhuma regra combina, a subcategoria do Saurus decide.
  var POR_SUB = {
    'LIMPADORES': 'multiuso', 'ODORIZANTES': 'odorizador', 'HIGIENE PESSOAL': 'corpo', 'LIXEIRAS': 'lixeira', 'TALHERES E COZINHA': 'preparo',
    'LUVAS DESCARTAVEIS': 'luva-procedimento', 'FERRAMENTAS': 'ferramentas', 'SACO DE LIXO': 'saco-lixo', 'LUVAS LIMPEZA': 'luva-latex-limp',
    'DESINFETANTES': 'desinfetante', 'DETERGENTES SABOES': 'detergente', 'HIDRAULICA': 'hidraulica', 'NAO PERECIVEIS': 'cafe', 'ELETRICA': 'eletrica',
    'SAPATOS': 'sapato', 'PAPEIS TOALHA': 'toalha', 'PROPES TOUCAS E AVENTAIS': 'avental', 'BALDES': 'balde', 'ORGANIZADORES': 'organizacao',
    'LINHA PROFISSIONAL': 'detergente', 'VASILHAS PLASTICAS': 'pote', 'COPOS': 'copo-desc', 'HOSPITALAR': 'procedimentos', 'SANITIZANTES': 'desinfetante',
    'PAPEIS HIGIENICOS': 'higienico', 'BOMBONIERE': 'doces', 'CERAS SELANTES IMPERMEABIL': 'cera', 'SINALIZACAO': 'sinalizacao', 'CONTROLE DE PRAGAS': 'inseticida',
    'DESENGORDURANTES DESENGRAXAN': 'desengordurante', 'AMACIANTES': 'amaciante', 'PROTETORES': 'capacete', 'MASCARAS': 'mascara', 'PAPELARIA': 'escritorio',
    'ELETRODOMESTICOS': 'eletro', 'EMBALAGENS DESCARTAVEIS': 'embalagem', 'RODOS VASSOURAS E AFINS': 'cabo', 'UTILIDADES': 'utilidades', 'UTILIDADES DOMESTICAS': 'diversos'
  };
  var TIPOS = {};
  T.forEach(function (t, i) { TIPOS[t[0]] = { id: t[0], nome: t[1], depto: t[2], icone: t[3], ordem: i }; });
  TIPOS['diversos'] = { id: 'diversos', nome: 'Diversos', depto: 'outros', icone: 'caixa', ordem: 900 };
  TIPOS['a-definir'] = { id: 'a-definir', nome: 'A classificar', depto: 'outros', icone: 'caixa', ordem: 999 };
  var DEP = {}; DEPTOS.forEach(function (d, i) { d.ordem = i; DEP[d.id] = d; });
  // Tipos que a loja parou de vender: ficam no cadastro e no painel (filtro Ocultos), mas fora do site. Para voltar a vender, tire daqui.
  var FORA_DO_SITE = { doces: 1 };
  var lojaDoTipo = function (id) { var t = TIPOS[id]; return t ? DEP[t.depto].loja : 'multclean'; };

  /* ------------------------------------------------------------------ 2. Texto */
  var semAcento = function (s) { return String(s == null ? '' : s).normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
  var norm = function (s) { return semAcento(s).toUpperCase().replace(/\s+/g, ' ').trim(); };
  // Abreviações do Saurus -> palavra inteira (vale para classificar, buscar e exibir)
  var ABREV = {
    'LIMP': 'LIMPADOR', 'DESINF': 'DESINFETANTE', 'DESINFENTANTE': 'DESINFETANTE', 'DESIFETANTE': 'DESINFETANTE', 'INSET': 'INSETICIDA', 'GFA': 'GARRAFA',
    'ABRAC': 'ABRACADEIRA', 'DESENUPIDOR': 'DESENTUPIDOR', 'LIXERIA': 'LIXEIRA', 'GARRAFABTERMICA': 'GARRAFA TERMICA', 'HIG': 'HIGIENICO', 'TERM': 'TERMICA',
    'ALUM': 'ALUMINIO', 'DESC': 'DESCARTAVEL', 'DESCART': 'DESCARTAVEL', 'DECARTAVEIS': 'DESCARTAVEIS', 'DECARTAVEL': 'DESCARTAVEL', 'SANF': 'SANFONADA', 'TRANSP': 'TRANSPARENTE', 'TRASP': 'TRANSPARENTE', 'TRASPARENTE': 'TRANSPARENTE', 'TRASNPARENTE': 'TRANSPARENTE',
    'LIQ': 'LIQUIDO', 'PLAST': 'PLASTICO', 'ANTIDERRAP': 'ANTIDERRAPANTE', 'ANTEDERRAPANTE': 'ANTIDERRAPANTE', 'DEMARC': 'DEMARCACAO', 'ADESIV': 'ADESIVA', 'AEROSSOL': 'AEROSSOL', 'AERO': 'AEROSSOL',
    'CIRURG': 'CIRURGICA', 'INTERF': 'INTERFOLHADO', 'PERF': 'PERFUMADA', 'BASCULANE': 'BASCULANTE', 'BASCULANT': 'BASCULANTE', 'SEG': 'SEGURANCA', 'ORG': 'ORGANIZADOR', 'CONC': 'CONCENTRADO', 'CONCENT': 'CONCENTRADO',
    'CREM': 'CREMOSO', 'BISC': 'BISCOITO', 'ADES': 'ADESIVA', 'SCOTH': 'SCOTCH', 'APERELHO': 'APARELHO', 'SQUEEEZE': 'SQUEEZE', 'TRANCADA': 'TRANCADA', 'PROC': 'PROCEDIMENTO', 'BANH': 'BANHEIRO', 'REFEIC': 'REFEICAO',
    'IMPERM': 'IMPERMEAVEL', 'REFORC': 'REFORCADA', 'MICR': 'MICROFIBRA', 'MICROF': 'MICROFIBRA', 'DESENG': 'DESENGORDURANTE', 'ELET': 'ELETRICO', 'DESINFET': 'DESINFETANTE', 'ELAST': 'ELASTICO', 'ALG': 'ALGODAO', 'CONJ': 'CONJUNTO', 'INTERFOLHA': 'INTERFOLHA',
    'BCO': 'BRANCO', 'BCA': 'BRANCA', 'AMAR': 'AMARELO', 'VERM': 'VERMELHO', 'LARAN': 'LARANJA', 'LOUCA': 'LOUCA', 'COMP': 'COMPRESSAO', 'PORCELANATO': 'PORCELANATO', 'ANTIEMBACANTE': 'ANTIEMBACANTE', 'QUADRUPLA': 'QUADRUPLA', 'PREST': 'PRESTO', 'ABERTU': 'ABERTURA', 'APAR': 'APARELHO', 'SUP': 'SUPORTE'
  };
  // Abreviações que só valem na primeira palavra
  var ABREV1 = { 'SH': 'SHAMPOO', 'COND': 'CONDICIONADOR', 'SAB': 'SABONETE', 'PH': 'PAPEL HIGIENICO', 'DET': 'DETERGENTE', 'TT': '', 'CGA': '', 'MANG': 'MANGUEIRA', 'GUARD': 'GUARDANAPO', 'CHOC': 'CHOCOLATE', 'BEB': 'BEBIDA', 'DES': 'DESINFETANTE', 'PURIF': 'PURIFICADOR', 'DESOD': 'DESODORIZADOR', 'DESODOR': 'DESODORIZADOR', 'PCT': 'PACOTE', 'ALGODA': 'ALGODAO', 'PLASV': 'PLASVALE' };
  // Chave usada pelas regras: sem pontuação
  function chave(nome) {
    return norm(nome).replace(/[^A-Z0-9%]+/g, ' ').replace(/\bC (PANO|RODINHO|LAVA|ESCOVA)\b/, 'C $1').trim();
  }
  function expandir(k) {
    var p = k.split(' ');
    if (p.length > 1 && ABREV1[p[0]] !== undefined) p[0] = ABREV1[p[0]];
    return p.map(function (w, i) { return ABREV[w] !== undefined ? ABREV[w] : w; }).join(' ').replace(/\s+/g, ' ').trim();
  }

  function classificar(nome, sub) {
    var k = chave(nome), x = expandir(k), i;
    for (i = 0; i < T.length; i++) if (T[i][4].test(k)) return { tipo: T[i][0], modo: 'regra' };
    if (x !== k) for (i = 0; i < T.length; i++) if (T[i][4].test(x)) return { tipo: T[i][0], modo: 'regra' };
    var s = chave(sub || '');
    if (POR_SUB[s]) return { tipo: POR_SUB[s], modo: POR_SUB[s] === 'diversos' ? 'nenhum' : 'categoria' };
    return { tipo: 'a-definir', modo: 'nenhum' };
  }

  /* ------------------------------------------------------------------ 3. Nome bonito */
  var ACENTOS = ('ação ações abraçadeira acessórios ácida ácido aço acrílica acrílico açúcar água águia alça alcalino álcool alcoólico algodão alumínio amônio anatômico antisséptico armação aromática áspera assadeira ' +
    'atômico ausência auricular balança balcão bastão blusão botão botijão básico cabeça café calção cáustica cerâmica cerâmicas cestão chá chão cilíndrica cirúrgica cítrica clássico clínico colágeno compressão ' +
    'concentração cônico construção cordão decoração demarcação depilação descartáveis descartável desmontável dinâmico dobrável doméstica doméstico econômica elástico elétrica elétrico eletrônica eletrônicos eletrostático empilhável enzimático ' +
    'ergonômica ergonômico escovão esfregão esferográfica espátula essência estágios estéril etílico extensão extensível facão família fêmea flexível fósforo fósforos frágil funções funil garrafão geométrica galão ' +
    'hermético higiênico hortelã hidráulica impermeável imã infância inox inoxidável instantâneo intimus lâmina lâminas lâmpada látex lavatório lençol lenço leão ligação limão líquida líquido lírio lítio loção louça louças luminária maçã macacão macarrão maciço mágica mágico magnético manutenção mão ' +
    'máquina máquinas máscara média médio metálica metálico móveis mictório mourão multissifão não nitrílica notável núcleo nutrição óculos óleo orquídea paixão pão pá padrão peça peças pérola pêssego pilão plástica plástico plásticos poliéster pós prático precisão pressão pó procedimento própolis proteção química químicos ' +
    'rápido rápida reposição redução refeição regulável relógio removível reservatório resistência respiratória retrátil reutilizável rolão romã rotatório sabão sanitária sanitário sapólio saponáceo seção segurança sanitárias silício sinalização sintética sintético sódio solução superflexível tábua taça têxtil térmica térmico torrão trança trançada três tampão ' +
    'umectação único unitário útil vácuo válvula vanádio vedação verão xícara xícaras piaçava piaçanyl tripé técnica elétrico pás tênis baía avelã avelãs maracujá grão cadarço ' +
    'polietileno poliuretano quaternário refratário secagem ráfia mecânico cardápio colher ampola gás número série tração fração função até três está cirúrgico sílica gengibre açaí balcões cartão algodões ' +
    'propé propés bebê ypê uva néctar antiembaçante desengordurante alimentício alimentícia acético cônica ártico ótico sofá chapéu pônei coração emoção edição coleção opção reforço reforçado reforçada moído lembranças calçados calçado josé são macio crème ônibus trançado coleção proteção giratório úmido quádrupla japonês básica híbrido precisão ').split(/\s+/);
  var DIC = {}; ACENTOS.forEach(function (w) { DIC[norm(w)] = w; });
  // Marcas: como aparecem na planilha -> como exibir
  var MARCAS = ('Asa do Brasil|Tramontina|Nobre|Bettanin|Bralimpia|Vonder|Triel|StartPro|Start|Azulim|Ypê=YPE|Plasvale|Pura Casa=PURACASA|Pura Casa|Inoven|Descarpack|Supermax|Medix|Volk|Imbat|Sticky Shoes|Worker|Condor|Rodos 2000|Dicastro|Braslixo|Copobras|Copozan|Termopot|Strawplast|Premisse|Exaccta|Trilha|Florax|Notável=NOTAVEL|Luxus|Snob|Neve|Ternura|Elite|Veja|Cif|Glade|Bom Ar|Air Wick|Coala|CapterPlus|Only|Florabella|UpHand|Uppro|Asseptgel|Scotch-Brite=SCOTCH BRITE|Collins|Daneva|Avila|Nove54=NOVE 54|Nove54=NOVE54|Nove54=954|Jaguar|Rischioto|Sanremo|Brinox|Unitermi|Invicta|Termolar|Wincy|Simonaggio|Catuai|Kapazi|Tek Bond=TEK BOND|Tek Bond=TEKBOND|Pado|Rayovac|Elgin|Duracell|Panasonic|SBP|Raid|Baygon|Harpic|Pato|Omo|Tixan|Brilhante|Comfort|Downy|Vanish|Tuff|Assolan|Bombril|Limpol|Minuano|Oeste|Qboa|Ebão=EBAO|Proeza|Casaflor|Casa & Perfume=CASA E PERFUME|Casa & Perfume=CASA PERFUME|Ajax|Pinho Sol|Pinho Brilho|Lysoform|Wyda|Globo Pack=GLOBOPACK|Globo Pack|Boreda|Leão=LEAO|Trento|Trident|Tic Tac|Garoto|Nestlé=NESTLE|Lacta|Plasutil|Arqplast|Erca|Santana|Nadir|Melitta|Melitta=MELITA|Brigitta|União=UNIAO|Pérola=PEROLA|Guarany|Tekna|Romher|Perfect Pro=PERFECTPRO|Perfect Pro|Kunber|Santepel|Protex|Dove|Elsève=ELSEVE|Nivea|Neutrogena|Johnson|Colgate|Mucambo|Danny|Kalipso|Vulcaflex|Vabene|Talge|Cremer|Topz|HNDesc|Prevemax|Grampel|Uniglove=UNIGLOVES|Safemax|AdvanSafety|SuperSafety|Pega Forte|Assim|Ariel|Triex|Politriz|Pretita|Ki-Jóia=KI JOIA|Ki-Jóia=KIJOIA|Radium|Alumil|Orleplast|Segplast|Flexpack|Kerocopo|Ecocoppo|Darnel|Totalplast|Plazapel|Prafesta|Papacopo|Starlux|Empalux|Legrand|Ducampo|Brasso|Poliflor|Destac|Glix|Audax|Farnese|Sabomed|Albany|Pom Pom|Piquitucho|Farmax|Vicunha|Barichello|Leme|Casita|Marinex|Aladdin|Cadence|Mallory|Mondial|Plasnew|Millenium|Krona|Irwin|Norton|Adere|Durex|Bic|Compactor|Pilot|Clara|Globo|Kyrios|Copalimpa|Dular|Shangrila|Panosul|Superpro=SUPERPRO|Superpro=SUPER PRO|Star Clean|Rubbermaid|Prati|Aquapool|Remy|Indy|Jimo|Cruzeiro|Arplus|Ar Gradável=AR GRADAVEL|Tropical|Stolf|Plasdort|Plasmont|Inplast|Sicmol|Agratto|Brastemp|Wap|Multilaser|Polyvox|Castelo|Tres Poderes|Rancheiro|Zerocal|Linea|Ninho|La Fruit|Bauducco|Gomes da Costa|Andorinha|Nucete|Singer|Loctite|Super Bonder|Gina|Fiat Lux|Cricket|Drink|Hillo|Upperpro|Finish|Argus|Maxxy|Clear|Oxi|Baby Soft|Fofo|JFeres=JFERES|JFeres=J FERES|Maki|Clive|Belize').split('|').map(function (m) {
    var p = m.split('='); return { nome: p[0], re: new RegExp('(^| )' + norm(p[1] || p[0]).replace(/[^A-Z0-9 ]/g, ' ').replace(/ +/g, ' ') + '(?= |$)') };
  });
  // Palavras genéricas que também são marca: só valem como marca se não houver outra
  var MARCA_FRACA = { 'Clear': 1, 'Tropical': 1, 'Elite': 1, 'Neve': 1, 'Clara': 1, 'Only': 0, 'Drink': 1, 'Prati': 1, 'Start': 0, 'Globo': 0, 'Assim': 0, 'Oxi': 1, 'Star Clean': 0, 'Belize': 1, 'Fofo': 1, 'Durex': 1, 'Pérola': 1 };
  function marcaDe(nome, col) {
    var k = ' ' + preparar(nome).replace(/TRES_M/g, 'MARCA3M').replace(/NOVE_54/g, 'NOVE54').replace(/[^A-Z0-9]+/g, ' ').trim(), fraca = '';
    if (/ MARCA3M/.test(k)) return '3M';
    for (var i = 0; i < MARCAS.length; i++) if (MARCAS[i].re.test(k)) { if (MARCA_FRACA[MARCAS[i].nome]) { fraca = fraca || MARCAS[i].nome; continue; } return MARCAS[i].nome; }
    var c = String(col || '').trim();
    if (c && !/^sem marca$/i.test(c)) return c;
    return fraca;
  }
  var SIGLAS = /^(TNT|PVC|PVA|PP|PS|PET|LED|PU|EPS|EVA|PEAD|INMETRO|UHS|HS|PFF1|PFF2|N95|CA|SBP|FPS|GPM|NPF|FX|VM|AA|AAA|3M|GG|XG|XGG|XP|MDF|ABS|FD|FS|UZ|EPI|CIPA|INPM|WAP|BTF|VHB|WC|USB|II|III|IV|XT|TWS|PCP|OPV|APV|CR|MS|A4)$/;
  var MIUDAS = { DE: 1, DA: 1, DO: 1, DAS: 1, DOS: 1, E: 1, COM: 1, SEM: 1, PARA: 1, EM: 1, A: 1, O: 1, OU: 1, POR: 1, NO: 1, NA: 1 };
  var MARCA_TXT = {}; MARCAS.forEach(function (m) { if (m.nome.indexOf(' ') < 0 && !MARCA_FRACA[m.nome]) MARCA_TXT[norm(m.nome).replace(/[^A-Z0-9]/g, '')] = m.nome; });
  // Arruma manias de digitação antes de qualquer leitura
  function preparar(txt) {
    var s = norm(txt).replace(/^C\.(?=PANO|RODINHO|LAVA|ESCOVA)/, '').replace(/^U\.(?=COADOR)/, '').replace(/\bMICR\.\s*(CART|AVUL)\.?\s*/g, 'MICROFIBRA ').replace(/\bPURACASA\b/g, 'PURA CASA')
      .replace(/\s*-?\s*LOTE:?.*$/, '').replace(/\(?FABR:.*$/, '').replace(/\bLOT \d+.*$/, '').replace(/\bQTD\.?.*$/, '').replace(/\bUN\/?\d{4}(\/\w+)?/g, ' ').replace(/\b[A-Z]{2}\/00\d+\b/g, ' ').replace(/\bL\d+P\d+\b/g, ' ').replace(/\/ ?UN\b/g, ' ').replace(/\bFR(?= |$)/g, ' ').replace(/(\d)(ROLOS)\b/g, '$1 $2').replace(/\bINDS\.? ?/g, 'INDUSTRIAL ').replace(/[*#]+/g, ' ')
      .replace(/\bC\/ELA\b/g, 'COM ELASTICO').replace(/\bC\/CAD\b/g, 'COM CADARCO').replace(/\bS\/ ?B\b/g, 'SEM BICO').replace(/\bC\/F\b/g, 'COM FORRO').replace(/\bNOVE ?54\b|\b954\b/g, 'NOVE_54').replace(/\bSCOTH\b/g, 'SCOTCH');
    // "3M" é marca nestes produtos; nos outros, são 3 metros
    if (/SCOTCH|FITA|RESPIR|MASCARA|CAPACETE|PROTETOR|ESPONJA|FIBRA|PONJITA|LUVA|DUREX|CARNEIRA|TIRANTE/.test(s)) s = s.replace(/(^|[^\dX,.] )3 ?M(?= |$)/g, '$1TRES_M').replace(/^3M /, 'TRES_M ');
    return s.replace(/\s+/g, ' ').trim();
  }
  function cap(w) { return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase(); }
  function bonito(txt) {
    var s = preparar(txt).replace(/([A-Z])\+(?=[A-Z])/g, '$1 + ');
    s = s
      .replace(/\bC\/ ?/g, 'COM ').replace(/\bS\/ ?/g, 'SEM ').replace(/\bP\/ ?(?=[A-Z(])/g, 'PARA ').replace(/\bC PO\b/g, 'COM PO').replace(/\bS ?PO\b/g, 'SEM PO').replace(/\bC CABO\b/g, 'COM CABO').replace(/\bS CABO\b/g, 'SEM CABO').replace(/\bC TAMPA\b/g, 'COM TAMPA').replace(/\bC (?=(REGUL|SUPORTE|FORRO|TALHER|PIRES|PEDAL|RODAS|VALV|TRAVA|ELAST|BUCHA|CADEADO|ESTOJO|MOEDA|\d))/g, 'COM ')
      .replace(/\bP (?=(MOP|MICTORIO|PAPEL|FILTRO|LIXO|CARRO|VASSOURA|MANG|SOBREMESA|CAPACETE|COZINHA|BANHEIRO|CEREAIS|TELEF|ENCER|EXTENS|MADEIRA|CONCRETO|METAIS|PIA|PISO|CAFE|DRINK|PODA|MATO|ENXADA|JARDIM|MOTO|MOLHO|SORO))/g, 'PARA ')
      .replace(/([A-Z]) \/ ?(?=[A-Z])/g, '$1/').replace(/\b(\d)\.(\d\/\d)/g, '$1 $2')
      .replace(/(\d)\s*(LITROS?|LTRS?|LTS?|LT)\b\.?/g, '$1 L').replace(/(\d)\s*L\b/g, '$1 L').replace(/(\d)\s*ML\b/g, '$1 ml').replace(/(\d)\s*KGS?\b/g, '$1 kg').replace(/(\d)\s*(GRS?|G)\b/g, '$1 g')
      .replace(/(\d)\s*CM\b/g, '$1 cm').replace(/(\d)\s*MM\b/g, '$1 mm').replace(/(\d)\s*(MTS?|M)\b/g, '$1 m').replace(/(\d)\s*V\b/g, '$1 V').replace(/(\d)\s*W\b/g, '$1 W')
      .replace(/(\d)\s*(UNIDADES|UNIDADE|UNIDS?|UNDS?|UND|UN)\b\.?/g, '$1 un.').replace(/(\d)\s*(PCS|PC|PECAS)\b/g, '$1 peças').replace(/(\d)\s*(FLS|FOLHAS)\b/g, '$1 folhas').replace(/(\d)\s*X\s*(?=\d)/g, '$1x')
      .replace(/\bTAM(?:\. ?| )(?=[A-Z0-9])|\bTAM(?=\d)/g, 'tam. ').replace(/(\d)(MM|CM|M)X(?=\d)/g, function (z, a, b) { return a + ' ' + b.toLowerCase() + ' x '; }).replace(/(^| )(UN|UND|UNID)(?= |$)/g, ' ').replace(/ - |- | -(?=\w)/g, ' · ').replace(/\s+/g, ' ').trim();
    var out = s.split(' ').map(function (w, i) {
      if (/^[a-z.·çãõéí]+$/.test(w)) return w;                               // já formatado (ml, un., tam.)
      var m = /^([("']*)([^("')\s]*?)([)"',.;:]*)$/.exec(w); if (!m) return w;
      var pre = m[1], c = m[2], pos = m[3].replace(/[.;:,]+$/, m[3].indexOf(')') >= 0 ? '' : '');
      if (!c) return pre + pos;
      if (c.indexOf('/') > 0 && !/\d/.test(c)) return pre + c.split('/').map(pal).join('/') + pos;
      if (c.indexOf('-') > 0 && !/\d/.test(c)) return pre + c.split('-').map(pal).join('-') + pos;
      return pre + pal(c, i) + pos;
    }).join(' ');
    function pal(c, i) {
      if (c === 'TRES_M') return '3M';
      if (c === 'NOVE_54') return 'Nove54';
      if (/\d/.test(c)) return c;
      var a = ABREV[c]; if (i === 0 && ABREV1[c] !== undefined) a = ABREV1[c];
      if (a === '') return '';
      if (a) c = a;
      if (SIGLAS.test(c)) return c;
      if (MIUDAS[c] && i !== 0) return c.toLowerCase();
      if (MARCA_TXT[c]) return MARCA_TXT[c];
      if (c.length === 1) return c;
      return c.split(' ').map(function (x) { return cap(DIC[x] || x); }).join(' ');
    }
    out = out.replace(/\s+([,.)])/g, '$1').replace(/\s+·\s*$/, '').replace(/^\s*·\s*/, '').replace(/\s+/g, ' ').replace(/Pura Casa Pura Casa/, 'Pura Casa').trim();
    MARCAS.forEach(function (m) { if (m.nome.indexOf(' ') > 0 && m.re.test(chave(out))) { out = out.replace(new RegExp(m.nome.replace(/[^\w ]/g, '.?'), 'i'), m.nome); } });
    return out.charAt(0).toUpperCase() + out.slice(1);
  }

  /* ------------------------------------------------------------------ 4. Variações (tamanho, cor, volume...) */
  var CORES = { BRANCO: 'Branco', BRANCA: 'Branco', BCO: 'Branco', BCA: 'Branco', PRETO: 'Preto', PRETA: 'Preto', PTO: 'Preto', PTA: 'Preto', AZUL: 'Azul', AZL: 'Azul', BLUE: 'Azul', VERDE: 'Verde', VERMELHO: 'Vermelho', VERMELHA: 'Vermelho', VERM: 'Vermelho', VRM: 'Vermelho', AMARELO: 'Amarelo', AMARELA: 'Amarelo', AMARELAL: 'Amarelo', AML: 'Amarelo', ROSA: 'Rosa', LARANJA: 'Laranja', LARAN: 'Laranja', CINZA: 'Cinza', ROXO: 'Roxo', ROXA: 'Roxo', LILAS: 'Lilás', BEGE: 'Bege', BEJE: 'Bege', MARROM: 'Marrom', MARRON: 'Marrom', MRM: 'Marrom', CREME: 'Creme', INCOLOR: 'Incolor', TRANSPARENTE: 'Transparente', TRANSP: 'Transparente', TRASP: 'Transparente' };
  var HEX = { Branco: '#FFFFFF', Preto: '#1F2430', Azul: '#1D6FD8', Verde: '#2E9E54', Vermelho: '#D5302B', Amarelo: '#F6C515', Rosa: '#F08BB4', Laranja: '#F2811D', Cinza: '#9AA3AF', Roxo: '#7C3FB0', 'Lilás': '#B79AE0', Bege: '#E4D3B4', Marrom: '#7A4B2A', Creme: '#F3E6C6' };
  var AROMAS = 'ERVA DOCE|CHA BRANCO|ORQUIDEA NEGRA|AMEIXA NEGRA|AMEIXA DOURADA|FLOR DE LARANJEIRA|FLORES DO CAMPO|FLORES CAMP|FLORES DE LAVANDA|FLORES DO MEDITERRANEO|LAVANDA DA FRANCA|ALECRIM DO CAMPO|FRESCOR DO CAMPO|BRISA SUAVE|BRISA CITRICA DE VERAO|RAIO DE SOL|MISTERO DI AMORE|BELA FLORE|AURORA ORIENTE|SENSUALIDAD ROXO|SENSUALIDAD|AMABLE LARANJA|AMABLE|AGRADABLE AZUL|AGRADABLE|FRUTAS VERMELHAS|TALCO BABY|TUTTI FRUTI|DOCE VIDA|AMOR VERAO|CITRUS MIX|TORTA DE MACA|CAPIM CIDREIRA|FRESH LEMON|LAVICS LAVANDA|MORANGO COM CHAMPANHE|ERVA DOCE COM HORTELA|LAVANDA GRAPE|ROMA E MACA|LAVANDA E MENTA|LEMBRANCAS DE INFANCIA|FRESCOR DE AGUAS FLORAIS|FRUTAS E FLORES VIBRANTES|CAMPOS DE LAVANDA|LAVANDA|EUCALIPTO|FLORAL|TALCO|MARINER|MARINE|AQUAMARINE|ALECRIM|LIMAO|CITRUS|JASMIM|BAMBU|BAMBOO|ALGODAO|PESSEGO|MORANGO|MACA|COCO|NEUTRO|CLEAR|PITANGA|PEROLADO|WAVE|ABSOLUTTE|FLORATTA|FLORATA|FELICIDADE|PAIXAO|PASSION|INTUITIVE|DREAMS|DESIRE|MENTA|HORTELA|CEREJA|VERBENA|CAMPESTRE|SECRET|SUMMER|CAMOMILA|MELANCIA|CANELA|UVA|MARACUJA|MANGA|GOIABA|CAJU|LARANJA|TROPICAL|ACONCHEGO|CARINHO|MACIEZ|PRIMAVERA|TRADICIONAL|ORIGINAL|CLASSICO|AMOR|POLAR|BRISA|FRESH|SEM AROMA'.split('|');
  var RE_AROMA = new RegExp('(^| )(' + AROMAS.join('|') + ')(?= |$)');
  var COM_AROMA = {}; 'agua-sanitaria alcool sabao-po sabao-liquido sabao-barra amaciante desinfetante detergente-louca detergente limpa-vidros lustra sapolio perfumado multiuso flotador desincrustante mictorio difusor aparelho-aroma odorizador inseticida sabonete-liq-prof sabonete cabelo bucal corpo cafe doces mercearia banheiro desengordurante'.split(' ').forEach(function (t) { COM_AROMA[t] = 1; });
  var COM_TAM = {}; 'luva-nitrilica luva-vinil luva-plastica luva-procedimento luva-nitrilica-limp luva-latex-limp luva-trabalho vestimenta avental touca'.split(' ').forEach(function (t) { COM_TAM[t] = 1; });
  var COM_NUM = { botina: 1, bota: 1, sapato: 1 };
  var SEM_COR = { cafe: 1, doces: 1, mercearia: 1, 'sabao-po': 1 };
  var dec = function (x) { return parseFloat(String(x).replace(',', '.')); };
  var nbr = function (v) { return String(Math.round(v * 1000) / 1000).replace('.', ','); };

  // Devolve {tam, num, cor, med, aroma, qtd, volt} e o "miolo" do nome (o que identifica a família)
  function atributos(nome, tipo) {
    var a = {}, s = ' ' + preparar(nome)
      .replace(/\b([CS])\/ ?PO\b/g, '$1 PO').replace(/\bSEM PO\b/g, 'S PO').replace(/\bCOM PO\b/g, 'C PO').replace(/\bSPO\b/g, 'S PO').replace(/\bC PO\b/g, 'COMPO').replace(/\bS PO\b/g, 'SEMPO')
      .replace(/\b(C\/?|COM) ?CABO\b/g, 'COMCABO').replace(/\b(S\/?|SEM) ?CABO\b/g, 'SEMCABO').replace(/\b(S\/|SEM) ?/g, 'SEM_').replace(/\b(C\/F|C FORRO|COM FORRO|FORRADA)\b/g, 'FORRADA')
      .replace(/\bP\/ ?/g, 'PARA ').replace(/\bC\/ ?/g, 'C ') + ' ';
    s = s.replace(/[^A-Z0-9%.,\/"_ -]+/g, ' ');
    var tira = function (re, fn) { var m = re.exec(s); if (!m) return false; fn(m); s = s.slice(0, m.index) + ' ' + s.slice(m.index + m[0].length); return true; };
    tira(/ (BIVOLT|(?:110|127|220) ?V)(?= )/, function (m) { a.volt = m[1] === 'BIVOLT' ? 'Bivolt' : m[1].replace(/ ?V/, ' V'); });
    // medidas compostas: 30X40CM, 45CM X 7,5M, 8X300
    tira(/ (\d+(?:[.,]\d+)?) ?(CM|MM|MTS?|M)? ?X ?(\d+(?:[.,]\d+)?)(?: ?X ?(\d+(?:[.,]\d+)?))? ?(CM|MM|MTS?|M|G|UN|UND)?(?= )/, function (m) {
      a.med = [m[1] + (m[2] && m[2] !== m[5] ? ' ' + un(m[2]) : ''), m[3], m[4]].filter(Boolean).join(' x ') + (m[5] ? ' ' + un(m[5]) : ''); a.medv = dec(m[1]) * 1000 + dec(m[3]);
    });
    // volume e peso
    tira(/ (\d+(?:[.,]\d+)?) ?(LITROS?|LTRS?|LTS?|L|ML|KGS?|KG|GRS?|G)(?=[ \/.])\.?/, function (m) {
      var v = dec(m[1]), u = m[2], t;
      if (/^ML/.test(u)) t = v >= 1000 ? [v / 1000, 'L', v] : [v, 'ml', v];
      else if (/^L/.test(u)) t = v < 1 ? [v * 1000, 'ml', v * 1000] : [v, 'L', v * 1000];
      else if (/^K/.test(u)) t = v < 1 ? [v * 1000, 'g', v * 1000] : [v, 'kg', v * 1000];
      else t = v >= 1000 ? [v / 1000, 'kg', v] : [v, 'g', v];
      var txt = nbr(t[0]) + ' ' + t[1];
      if (a.med) { a.med = txt + ' · ' + a.med; } else { a.med = txt; }
      a.medv = t[2]; a.vol = txt;
    });
    // comprimento simples: 40CM, 9MM
    if (!a.med) tira(/ (\d+(?:[.,]\d+)?) ?(CM|MM|MTS?|M)(?=[ .])/, function (m) { a.med = nbr(dec(m[1])) + ' ' + un(m[2]); a.medv = dec(m[1]) * ({ m: 1000, cm: 10, mm: 1 })[un(m[2])]; });
    // embalagem: C 100UN, 50 PARES
    tira(/ (?:C ?|COM |PCT ?|PC ?)?(\d+(?:[.,]\d{3})?) ?(UNIDADES|UNIDADE|UNID|UNDS|UND|UN|PARES|PCS|PECAS|FLS|FOLHAS|3PCS)(?=[ .])/, function (m) { var n = m[1].replace('.', ''); if (+n > 1) a.qtd = n + (/^PAR/.test(m[2]) ? ' pares' : /^F/.test(m[2]) ? ' folhas' : ' un.'); });
    if (!a.qtd) tira(/ (?:C|COM|PACOTE COM|CT) ?(\d{2,4})(?= )/, function (m) { a.qtd = m[1] + ' un.'; });
    if (COM_NUM[tipo]) {
      tira(/ (?:TAM\.? ?|N\.? ?|CM ?)?(3[3-9]|4[0-8])(?:\/\d+)?(?= )(?!.* (?:TAM\.? ?|N\.? ?|N)?(3[3-9]|4[0-8])(?:\/\d+)? )/, function (m) { a.num = m[1]; a.numv = +m[1]; });
      if (!a.num) tira(/ N(3[3-9]|4[0-8])[A-Z]*/, function (m) { a.num = m[1]; a.numv = +m[1]; });
    }
    if (COM_TAM[tipo]) {
      var TM = { XP: 'PP', PP: 'PP', P: 'P', PEQ: 'P', M: 'M', MED: 'M', G: 'G', GG: 'GG', XG: 'XG', XGG: 'XGG', EG: 'XG' }, TO = { PP: 1, P: 2, M: 3, G: 4, GG: 5, XG: 6, XGG: 7 };
      s = s.replace(/ TAM\.? ?(?=\w)/, ' TAM ').replace(/[" ](PP|P|M|G|GG)\/\d+[" ]/, ' TAM $1 ').replace(/ \(?0?\d{1,2}\)?(PP|P|M|G|GG) /, ' TAM $1 ').replace(/ (PP|P|M|G|GG|XG) ?\(?0?(\d{1,2})\)? (?=PAR|$| )/, ' TAM $1 ');
      if (!tira(/ TAM (XGG|XG|GG|PP|XP|EG|P|M|G|MED|PEQ)(?= )/, function (m) { a.tam = TM[m[1]]; })) {
        if (!tira(/ TAM UNICO(?= )/, function () { a.tam = 'Único'; a.tamv = 9; }))
          if (!tira(/ (?:TAM ?|T0?)(\d{1,2})(?= )( P| G| M)?/, function (m) { a.tam = m[1]; a.tamv = 10 + (+m[1]); }))
            tira(/ (XGG|XG|GG|PP|XP|P|M|G|MED|PEQ)(?= )(?!.* (?:XGG|XG|GG|PP|XP|P|M|G) )/, function (m) { a.tam = TM[m[1]]; });
      }
      if (a.tam && a.tamv == null) a.tamv = TO[a.tam] || 20;
    }
    if (COM_AROMA[tipo]) {
      var k = s.replace(/[^A-Z0-9% ]+/g, ' ').replace(/ +/g, ' '), m = RE_AROMA.exec(k);
      if (m) { a.aroma = m[2].split(' ').map(function (w, i) { return MIUDAS[w] && i ? w.toLowerCase() : cap(DIC[w] || w); }).join(' '); s = k.slice(0, m.index) + ' ' + k.slice(m.index + m[0].length); }
    }
    if (!SEM_COR[tipo] && !(COM_AROMA[tipo] && a.aroma)) {
      var cs = [];
      s = s.replace(/ (CORES|COR|COLOR) (SORTID[AO]S?|VARIADAS?|SORT) /, function () { cs.push('Sortida'); return ' '; }); s = s.split(' ').map(function (w) { return w; }).filter(function (w) { var c = CORES[w.replace(/[^A-Z]/g, '')]; if (c && !/\d/.test(w)) { if (cs.indexOf(c) < 0) cs.push(c); return false; } return true; }).join(' ');
      if (cs.length) a.cor = cs.join(' / ');
    }
    var miolo = expandir(s.replace(/[^A-Z0-9%_]+/g, ' ').replace(/ +/g, ' ').trim()).split(' ').filter(function (w) {
      return w && !/^(DE|DA|DO|COM|C|PARA|P|E|EM|UN|UND|UNDS|UNID|PCT|PT|PC|PAR|TAM|N|COR|REF|A|O|CX|FR|PEDACO|PECA|LTS?|REFIL_|NOBRE_)$/.test(w);
    }).map(function (w) { return w.replace(/AS?$/, 'O').replace(/OS?$/, 'O'); });   // masculino/feminino/plural não separa família
    miolo.sort();
    a.miolo = miolo.filter(function (w, i) { return /\d/.test(w) || miolo.indexOf(w) === i; }).join(' ');
    return a;
  }
  function un(u) { return /^MT?S?$/.test(u) ? 'm' : /^UN/.test(u) ? 'un.' : u.toLowerCase(); }

  var EIXOS = [['tam', 'Tamanho', 'tamv'], ['num', 'Numeração', 'numv'], ['med', 'Medida', 'medv'], ['aroma', 'Fragrância'], ['cor', 'Cor'], ['qtd', 'Embalagem'], ['volt', 'Voltagem']];

  // Tira do nome original os pedaços que viraram opção
  function nomeFamilia(nome, tipo, eixos) {
    var s = preparar(nome).replace(/\bP\/ ?/g, 'PARA ').replace(/\b([CS])\/ ?PO\b/g, '$1 PO');
    var tem = function (e) { return eixos.indexOf(e) >= 0; };
    if (tem('tam')) {
      s = s.replace(/"(PP|P|M|G|GG)\/\d+"/, ' ').replace(/\bTAM\.? ?(UNICO|XGG|XG|GG|PP|XP|EG|P|M|G|\d{1,2})( [PMG]\b)?/, ' ').replace(/\(0?\d{1,2}\) ?(PP|P|M|G|GG)\b/, ' ').replace(/\b(XG|PP|P|M|G|GG) ?\(\d{1,2}\)/, ' ').replace(/\b(PP|P|M|G|GG)\/\d+\b/, ' ').replace(/\bT0?\d{1,2} [PMG]\b/, ' ');
      s = s.replace(/(^| )(XGG|XG|GG|PP|XP|P|M|G|MED|PEQ)(?= |$)(?!.* (?:XGG|XG|GG|PP|XP|P|M|G)( |$))/, ' ');
    }
    if (tem('num')) s = s.replace(/\bCA \d[\d.]*/, ' ').replace(/ -? ?(?:TAM\.? ?|N\.? ?|CM ?)?(3[3-9]|4[0-8])(?:\/\d+)?(?=$| |[A-Z])(?!.* (?:TAM\.? ?|N\.? ?)?(3[3-9]|4[0-8])(?:\/\d+)?( |$))/, ' ');
    if (tem('med')) s = s.replace(/\b\d+(?:[.,]\d+)? ?(?:CM|MM|MTS?|M)? ?X ?\d+(?:[.,]\d+)?(?: ?X ?\d+(?:[.,]\d+)?)? ?(?:CM|MM|MTS?|M|G|UND?)?(?=[ ,.]|$)/, ' ').replace(/\b\d+(?:[.,]\d+)? ?(?:LITROS?|LTRS?|LTS?|L|ML|KGS?|GRS?|G)(?=[ \/.,]|$)\.?/, ' ').replace(/\b\d+(?:[.,]\d+)? ?(?:CM|MM|MTS?|M)(?=[ .,]|$)/, ' ');
    if (tem('qtd')) s = s.replace(/\b(?:C\/? ?|COM |PCT\.? ?C?\/?)?\d+(?:[.,]\d{3})? ?(?:UNIDADES|UNIDADE|UNID|UNDS|UND|UN|PARES|PCS|FLS|FOLHAS)\b\.?/, ' ').replace(/\b(?:C\/|COM ) ?\d{2,4}\b/, ' ');
    if (tem('volt')) s = s.replace(/\b(BIVOLT|(110|127|220) ?V)\b/g, ' ');
    if (tem('aroma')) { var k = s.replace(/[^A-Z0-9%,.\/ ]+/g, ' ').replace(/ +/g, ' '), m = RE_AROMA.exec(k); if (m) s = k.slice(0, m.index) + ' ' + k.slice(m.index + m[0].length); }
    if (tem('cor')) s = s.split(' ').filter(function (w) { return !(CORES[w.replace(/[^A-Z]/g, '')] && !/\d/.test(w)); }).join(' ').replace(/\b(CORES|COR|COLOR)( SORTID[AO]S?| VARIADAS?| SORT)?\b/, ' ');
    s = s.replace(/\s+/g, ' ').replace(/ [-\/·] ?$/, '').replace(/\(\s*\)/g, '').trim();
    return bonito(s);
  }

  /* ------------------------------------------------------------------ 5. Leitura da planilha */
  // Aceita as duas exportações do Saurus (com "ID_Produto..." ou "pro_idProduto...") e planilhas parecidas.
  var COLS = {
    id: ['idproduto', 'proidproduto', 'id', 'codigointerno'], ean: ['codigo', 'procodproduto', 'ean', 'codigodebarras', 'codbarras', 'gtin'],
    nome: ['produto', 'prodescproduto', 'descricao', 'nome', 'nomedoproduto'], preco: ['valorfinal', 'provprod', 'preco', 'precovenda', 'valorvenda', 'valor'],
    custo: ['valorcompra', 'provcompra', 'custo', 'precocusto'], cat: ['categoria', 'prodesccategoria'], sub: ['subcategoria', 'prodescsubcategoria'], marca: ['marca', 'prodescmarca'],
    un: ['medida', 'prodescmedida', 'unidade', 'un'], ativo: ['status'], ativoN: ['idstatus', 'prostatus'], estoque: ['qsaldo', 'estoque', 'saldo', 'qtdestoque'],
    loja: ['loja'], tipo: ['tipo', 'idtipo'], nomeSite: ['nomenosite'], ocultar: ['ocultar']
  };
  var chaveCol = function (s) { return semAcento(s).toLowerCase().replace(/[^a-z0-9]/g, ''); };
  function mapear(cab) { var m = {}, k = cab.map(chaveCol); Object.keys(COLS).forEach(function (c) { for (var i = 0; i < COLS[c].length; i++) { var j = k.indexOf(COLS[c][i]); if (j >= 0) { m[c] = j; return; } } }); return m; }
  function num(v) { if (typeof v === 'number') return isFinite(v) ? v : 0; var s = String(v == null ? '' : v).replace(/[^\d,.-]/g, ''); if (!s) return 0; if (s.indexOf(',') >= 0) s = s.replace(/\./g, '').replace(',', '.'); var n = parseFloat(s); return isFinite(n) ? n : 0; }
  // linhas: matriz (primeira linha com os títulos)
  function lerPlanilha(linhas) {
    var h = -1, m; for (var i = 0; i < Math.min(linhas.length, 12); i++) { m = mapear((linhas[i] || []).map(String)); if (m.id != null && m.nome != null) { h = i; break; } }
    if (h < 0) throw new Error('Não encontrei as colunas de código (ID_Produto) e nome (Produto) na planilha.');
    var out = [];
    for (i = h + 1; i < linhas.length; i++) {
      var l = linhas[i] || [], g = function (c) { return m[c] == null || l[m[c]] == null ? '' : l[m[c]]; };
      var id = String(g('id')).replace(/\.0+$/, '').trim(), nome = String(g('nome')).replace(/\s+/g, ' ').trim(); if (!id || !nome) continue;
      var st = String(g('ativo')).toLowerCase(), sn = String(g('ativoN')).trim();
      out.push({ id: id, ean: String(g('ean')).replace(/\.0+$/, '').trim(), nome: nome, preco: num(g('preco')), custo: num(g('custo')), cat: String(g('cat')), sub: String(g('sub')), marca: String(g('marca')), un: String(g('un')).trim(),
        ativo: st ? !/desat|inativ/.test(st) : sn !== '1', estoque: m.estoque == null ? null : num(g('estoque')) });
    }
    return out;
  }

  /* ------------------------------------------------------------------ 6. Montagem das lojas */
  // correcoes: { "<ID do Saurus>": { tipo, nome, ocultar } } — sempre vencem as regras
  function montar(itens, correcoes) {
    correcoes = correcoes || {};
    var rel = { lidos: itens.length, desativados: 0, internos: 0, publicados: 0, duplicados: [], semPreco: 0, aClassificar: [], precoSuspeito: [], linhas: [] }, grupos = {}, vistos = {};
    itens.forEach(function (x) {
      if (vistos[x.id]) return; vistos[x.id] = 1;
      var cx = correcoes[x.id] || {}, c = cx.tipo && TIPOS[cx.tipo] ? { tipo: cx.tipo, modo: 'correção' } : classificar(x.nome, x.sub), L = { x: x, tipo: c.tipo, modo: c.modo, alertas: [], sit: 'publicado' };
      rel.linhas.push(L);
      if (!x.ativo) { rel.desativados++; L.sit = 'desativado no Saurus'; return; }
      if (cx.ocultar || c.tipo === 'interno') { rel.internos++; L.sit = cx.ocultar ? 'oculto por correção' : 'uso interno (oculto)'; return; }
      if (c.tipo === 'a-definir' || c.tipo === 'diversos') { rel.aClassificar.push(L); L.alertas.push('classificar'); }
      if (!(x.preco > 0)) { rel.semPreco++; L.alertas.push('sem preço'); }
      else if (x.custo > 0 && (x.preco <= x.custo || x.preco > x.custo * 4)) { L.alertas.push(x.preco <= x.custo ? 'preço menor ou igual ao custo' : 'preço muito acima do custo'); rel.precoSuspeito.push(L); }
      var n = cx.nome || x.nome, a = atributos(n, c.tipo); L.a = a; L.nome = n;
      L.marca = marcaDe(n, x.marca);
      var k = c.tipo + '|' + L.marca + '|' + a.miolo; (grupos[k] = grupos[k] || []).push(L);
    });
    var lojas = { multclean: [], multseg: [] };
    Object.keys(grupos).forEach(function (k) {
      var g = grupos[k].slice().sort(function (p, q) { return p.x.id - q.x.id; }), tipo = g[0].tipo;
      var melhor = {}; g.forEach(function (L) { if (!L.a.med) return; var q = L.a.med.replace(/ cm\b/g, ''); L.a._m = q; if (!melhor[q] || L.a.med.length > melhor[q].length) melhor[q] = L.a.med; });
      g.forEach(function (L) { if (L.a._m && / x /.test(L.a._m)) L.a.med = melhor[L.a._m]; });
      var eixos = EIXOS.filter(function (e) { var v = {}, n = 0; g.forEach(function (L) { var t = L.a[e[0]] || ''; if (!v[t]) { v[t] = 1; n++; } }); return n > 1; });
      // opção que só aparece em parte dos itens e não distingue ninguém: sai
      var combos = function (ex) { var v = {}; g.forEach(function (L) { v[ex.map(function (e) { return L.a[e[0]] || ''; }).join('|')] = 1; }); return Object.keys(v).length; };
      eixos.slice().reverse().forEach(function (e) {
        var v = {}; g.forEach(function (L) { if (L.a[e[0]]) v[L.a[e[0]]] = 1; }); if (Object.keys(v).length > 1) return;
        var sem = eixos.filter(function (z) { return z !== e; }); if (sem.length && combos(sem) === combos(eixos)) eixos = sem;
      });
      // mesma combinação de opções = cadastro repetido: fica o que tem preço, código de barras e ID mais novo
      var porCombo = {};
      g.forEach(function (L) { var c = eixos.map(function (e) { return L.a[e[0]] || ''; }).join('|'); (porCombo[c] = porCombo[c] || []).push(L); });
      var skus = [];
      Object.keys(porCombo).forEach(function (c) {
        var l = porCombo[c]; if (l.length > 1) l.sort(function (p, q) { return (q.x.preco > 0) - (p.x.preco > 0) || (q.x.ean.length > 7) - (p.x.ean.length > 7) || q.x.id - p.x.id; });
        l.slice(1).forEach(function (L) { L.sit = 'repetido de ' + l[0].x.id; L.alertas.push('cadastro repetido'); rel.duplicados.push([L, l[0]]); });
        skus.push(l[0]);
      });
      skus.sort(function (p, q) { for (var i = 0; i < eixos.length; i++) { var e = eixos[i], d = e[2] ? (p.a[e[2]] || 0) - (q.a[e[2]] || 0) : String(p.a[e[0]] || '').localeCompare(String(q.a[e[0]] || '')); if (d) return d; } return p.x.id - q.x.id; });
      var ids = eixos.map(function (e) { return e[0]; }), base = skus.slice().sort(function (p, q) { return q.nome.length - p.nome.length; })[0];
      var nome = ids.length ? nomeFamilia(base.nome, tipo, ids) : bonito(base.nome);
      var fam = {
        i: g[0].x.id, n: nome, t: tipo, m: g[0].marca || '',
        e: ids.length ? ids : undefined,
        s: skus.map(function (L) {
          rel.publicados++; L.fam = g[0].x.id; L.nomeSite = nome;
          var o = [L.x.id, L.x.preco > 0 ? Math.round(L.x.preco * 100) / 100 : 0, L.x.ean.length > 5 ? L.x.ean : '', UNID[norm(L.x.un)] || ''];
          if (ids.length) o.push(ids.map(function (e) { return L.a[e] || ''; }));
          return o;
        })
      };
      var v = skus[0].a.vol || skus[0].a.med; if (skus.length === 1 || ids.indexOf('med') < 0) { if (v && v.length < 14) fam.b = v; }
      ['num', 'tam'].forEach(function (e) { if (skus[0].a[e] && ids.indexOf(e) < 0) fam.x = [e, skus[0].a[e]]; });   // para o filtro por tamanho/numeração
      if (skus[0].a.cor && ids.indexOf('cor') < 0 && HEX[skus[0].a.cor]) fam.c = skus[0].a.cor;
      lojas[lojaDoTipo(tipo)].push(fam);
    });
    Object.keys(lojas).forEach(function (l) { lojas[l].sort(function (a, b) { return TIPOS[a.t].ordem - TIPOS[b.t].ordem || a.n.localeCompare(b.n, 'pt-BR') || a.i - b.i; }); });
    rel.familias = { multclean: lojas.multclean.length, multseg: lojas.multseg.length };
    return { lojas: lojas, rel: rel };
  }
  var UNID = { CX: 'caixa', PCT: 'pacote', PT: 'pacote', PAR: 'par', PR: 'par', KG: 'kg', FD: 'fardo', RL: 'rolo', ROLO: 'rolo', MT: 'metro', M: 'metro', GL: 'galão', BB: 'bombona', LT: 'lata', CJ: 'conjunto', KIT: 'kit', JG: 'jogo', CT: 'cartela' };
  // Planilha de conferência (uso interno): uma linha por item, com a coluna "Corrigir" para o que estiver errado
  function conferencia(X, r) {
    var L = r.rel.linhas, w = X.utils.book_new(), nomeLoja = { multclean: 'MultClean', multseg: 'MultSeg' };
    var cab = ['ID_Produto', 'Código de barras', 'Nome no Saurus', 'Loja', 'Categoria', 'Tipo', 'Nome no site', 'Opção', 'Preço', 'Custo', 'Situação', 'Alertas', 'Corrigir tipo', 'Corrigir nome', 'Ocultar'];
    var linhas = L.map(function (l) { var t = TIPOS[l.tipo], d = DEP[t.depto]; return [+l.x.id || l.x.id, l.x.ean, l.x.nome, nomeLoja[d.loja], d.nome, t.nome, l.nomeSite || (l.a ? bonito(l.x.nome) : ''), l.a && l.nomeSite ? EIXOS.map(function (e) { return l.a[e[0]]; }).filter(Boolean).join(' · ') : '', l.x.preco > 0 ? Math.round(l.x.preco * 100) / 100 : '', l.x.custo > 0 ? Math.round(l.x.custo * 100) / 100 : '', l.sit, l.alertas.join('; '), '', '', '']; });
    var folha = function (nome, linhas2, larg) { var s = X.utils.aoa_to_sheet(linhas2); s['!cols'] = larg.map(function (n) { return { wch: n }; }); if (linhas2.length > 1) s['!autofilter'] = { ref: X.utils.encode_range({ s: { r: 0, c: 0 }, e: { r: linhas2.length - 1, c: linhas2[0].length - 1 } }) }; X.utils.book_append_sheet(w, s, nome); };
    folha('Itens', [cab].concat(linhas), [10, 16, 46, 11, 26, 26, 46, 26, 10, 10, 22, 30, 18, 24, 9]);
    var t = {}; L.forEach(function (l) { if (l.sit !== 'publicado') return; var k = l.tipo; t[k] = (t[k] || 0) + 1; });
    folha('Tipos', [['Tipo (usar em Corrigir tipo)', 'Nome do tipo', 'Categoria', 'Loja', 'Itens no site']].concat(Object.keys(TIPOS).sort(function (a, b) { return DEP[TIPOS[a].depto].ordem - DEP[TIPOS[b].depto].ordem || TIPOS[a].ordem - TIPOS[b].ordem; }).map(function (k) { return [k, TIPOS[k].nome, DEP[TIPOS[k].depto].nome, nomeLoja[DEP[TIPOS[k].depto].loja], t[k] || 0]; })), [26, 38, 30, 12, 13]);
    folha('Repetidos', [['ID repetido (fora do site)', 'Nome', 'Preço', 'ID que ficou no site', 'Nome', 'Preço']].concat(r.rel.duplicados.map(function (p) { return [+p[0].x.id, p[0].x.nome, p[0].x.preco || '', +p[1].x.id, p[1].x.nome, p[1].x.preco || '']; })), [22, 46, 10, 20, 46, 10]);
    folha('Preço para conferir', [['ID_Produto', 'Nome', 'Custo', 'Preço', 'Motivo']].concat(r.rel.precoSuspeito.map(function (l) { return [+l.x.id, l.x.nome, l.x.custo, l.x.preco, l.alertas.filter(function (a) { return /pre/.test(a); }).join('; ')]; })).concat(L.filter(function (l) { return l.sit === 'publicado' && !(l.x.preco > 0); }).map(function (l) { return [+l.x.id, l.x.nome, l.x.custo || '', '', 'sem preço']; })), [12, 50, 10, 10, 34]);
    return w;
  }
  // Lê de volta a planilha de conferência preenchida
  function lerCorrecoes(linhas) {
    var k = (linhas[0] || []).map(chaveCol), iI = k.indexOf('idproduto'), iT = k.indexOf('corrigirtipo'), iN = k.indexOf('corrigirnome'), iO = k.indexOf('ocultar'), out = {};
    if (iI < 0) throw new Error('A planilha de correções precisa da coluna ID_Produto.');
    linhas.slice(1).forEach(function (l) { var id = String(l[iI] || '').trim(), c = {}; if (!id) return; var t = String(iT < 0 ? '' : l[iT] || '').trim(), n = String(iN < 0 ? '' : l[iN] || '').trim(), o = String(iO < 0 ? '' : l[iO] || '').trim(); if (TIPOS[t]) c.tipo = t; if (n) c.nome = n; if (/^(s|sim|x|1)$/i.test(o)) c.ocultar = true; if (Object.keys(c).length) out[id] = c; });
    return out;
  }
  // Arquivo publicado: nunca leva custo, imposto ou qualquer dado interno
  function arquivo(loja, fams, quando) { return { v: 1, loja: loja, gerado: quando || new Date().toISOString(), itens: fams }; }

  return { DEPTOS: DEPTOS, TIPOS: TIPOS, DEP: DEP, FORA_DO_SITE: FORA_DO_SITE, T: T, EIXOS: EIXOS, HEX: HEX, norm: norm, chave: chave, expandir: expandir, classificar: classificar, lojaDoTipo: lojaDoTipo, semAcento: semAcento, bonito: bonito, preparar: preparar, marcaDe: marcaDe, atributos: atributos, lerPlanilha: lerPlanilha, montar: montar, arquivo: arquivo, conferencia: conferencia, lerCorrecoes: lerCorrecoes };
});
