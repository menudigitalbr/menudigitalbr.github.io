/* Grupo Mult · contrato de aluguel de equipamento, preenchido pelo painel para imprimir em duas vias.
   O texto é o do contrato em Word da MultClean (enviado pela dona em 23/12/2026), sem mudar nenhuma cláusula. Mudou só isto: saiu “Boleto” da forma de pagamento (a loja não aluga no boleto), entrou o endereço da sede nova
   (config.js > aluguel.locadora) e, na cláusula 1ª, a linha com a máquina, os dias e o valor. Se a loja mudar o contrato, mudar aqui também. */
window.CONTRATO = (function () {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  const PAG = [['receber', 'A receber'], ['credito', 'Crédito'], ['pix', 'PIX'], ['dinheiro', 'Dinheiro']];
  const br = s => { const p = String(s || '').split('-'); return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : ''; };
  const brl = v => window.BOLETO.brl(v);
  // campo em branco vira linha, para completar à caneta
  const campo = (v, mm) => v ? `<b class="v">${esc(v)}</b>` : `<i class="ln" style="width:${mm}mm"></i>`;
  const M = '<b>MULTCLEAN</b>', TA = '<b>Locatária</b>', TO = '<b>Locatário</b>', EQ = '<b>Equipamento</b>';
  const T = (n, t) => `<h2><span>${n}ª)</span>${t}</h2>`, C = (n, t, f) => `<p class="c${f ? ' f' : ''}"><b>${n})</b> ${t}</p>`;

  function via(d, L) {
    const ano = (d.data || '').slice(0, 4) || String(new Date().getFullYear()), dt = d.data ? d.data.split('-') : null, topo = `<img class="lg" src="${esc(L.logo)}" alt="MultClean">`;
    return `<section class="pg">${topo}
<h1>CONTRATO DE LOCAÇÃO DE MÁQUINAS E EQUIPAMENTOS</h1>
<p class="no"><b>Nº ${d.numero ? esc(d.numero) : '..................'}/${ano}</b></p>
<p class="g"><b>Locadora: ${esc(L.razao)}</b>, com sede à ${esc(L.endereco)}; com CNPJ de Nº: ${esc(L.cnpj)}, Telefone de Nº: ${esc(L.telefone)}, daqui em diante denominada de ${M}, e</p>
<p class="g"><b>Locatário:</b> ${campo(d.nome, 78)}, com C.N.P.J./ C.P.F. de Nº: ${campo(d.doc, 38)}, residência no endereço: ${campo(d.endereco, 78)} e CEP de N°: ${campo(d.cep, 30)} na cidade de: ${campo(d.cidade, 40)} daqui em diante denominado <b>LOCATÁRIO</b>, têm justo e contratado a locação de equipamento, a seguir descritos, mediante as cláusulas e condições:</p>
<p class="g"><b>1ª) Equipamento(s) / Preço(s) :</b> O valor referente a uma (1) diária é de ${brl(d.diaria).replace(/\s/, '')}.<br>${esc(d.maquina)}. ${d.dias} ${d.dias > 1 ? 'diárias' : 'diária'}${d.data ? ', de ' + br(d.data) + (d.volta ? ' a ' + br(d.volta) : '') : ''}. Valor: ${brl(d.diaria * d.dias)}.</p>
<p class="g pgto"><b>Forma de pagamento</b>: ${PAG.map(x => `<span><i class="cx">${d.pagamento === x[0] ? '✕' : '&nbsp;'}</i>${x[1]}</span>`).join('')}</p>
<h1 class="m">CONDIÇÕES GERAIS DA LOCAÇÃO DO EQUIPAMENTO MULTCLEAN</h1>
${T(2, 'Objeto da Locação')}
${C('2.1', `O objeto do presente contrato é a locação de equipamento ${M}, descritos e caracterizados acima, adiante referidos como <b>Equipamentos</b> e que serão entregues à ${TO} para fins expressamente fixados no presente.`)}
${T(3, 'Prazos de Locação')}
${C('3.1', `Este contrato começará a vigorar na data da sua assinatura e se encerrará após a data em que a ${TA} tiver devolvido todo o equipamento à ${M} e esta tiver aceito e recebido, sendo então assinado por ambas as partes um “<b>Recibo de Devolução de Equipamento</b>”.`)}
${T(4, 'Dos Direitos e das Obrigações da Locatária')}
${C('4.1', `Quaisquer danos que venham a ser causados a terceiros, direta ou indiretamente, pelo uso ou montagem regular ou irregular do ${EQ}, será de inteira responsabilidade da ${TA}, sem que esta possa, em qualquer tempo ou de qualquer forma, pretender transferir para a ${M} tal responsabilidade, no todo ou em parte.`)}
${T(5, 'Das Entregas, Devoluções ou Substituições')}
${C('5.1', `A entrega do Equipamento se fará no depósito da ${M}, ou empresa de transporte indicada ou aceita pela ${TA} ou seu representante legal, e à partir deste momento, o ${EQ} ficará sob inteira responsabilidade da ${TA}.`)}
${C('5.2', `A entrega do material e sua conferência dar-se-á no ato da assinatura do <b>“Contrato de Locação de Máquinas e Equipamentos”</b> emitido pela ${M} discriminando as quantidades de cada item e o seu retorno far-se-á mediante emissão de “<b>Recibo de Devolução de Equipamento</b>” discriminando as quantidades por itens.`)}
${C('5.3', `No caso de substituição de Equipamento locado, motivado por qualquer razão, bem como as devoluções dos equipamentos locados, as mesmas deverão ser efetuadas no depósito da ${M}.`)}
${T(6, 'Dos Preços e dos Pagamentos')}
${C('6.1', `Os preços e condições de pagamento da locação são aqueles indicados na cláusula 1ª do contrato e entende-se posto depósito da ${M}.`)}
${C('6.2', `O aluguel será cobrado desde a retirada do ${EQ} do depósito da ${M} e até a sua devolução, mediante a emissão de Notas Fiscais e correspondentes faturas referentes aos períodos de aluguel do equipamento locado, sendo seu valor calculado com base nos preços unitários, pelas quantidades e pelos dias de permanência fora do depósito da ${M} e de acordo com as condições de pagamento indicadas na cláusula 1ª do presente contrato.`)}
${C('6.3', `A devolução do ${EQ} e a assinatura do “<b>Recibo de Devolução de Equipamento</b>” não dá quitação à faturas ou pagamentos pendente`)}
</section><section class="pg">${topo}
${T(7, 'Da Propriedade, Guarda e Conservação dos Bens Locados')}
${C('7.1', `O ${EQ} é de plena, legítima e exclusiva propriedade da ${M} e assim permanecerá durante o tempo do presente contrato e o ${TO} dele não poderá, de nenhuma forma, dispor, sub-locar, ceder o seu uso, emprestá-lo, oferece-lo em penhor ou qualquer outra forma de garantia, nem admitindo que o mesmo seja penhorado ou de qualquer forma onerado; e, se for o caso, obriga-se a dar imediata comunicação à ${M}, sob pena de responsabilidade e imediata rescisão do contrato a critério da ${M}.`)}
${C('7.2', 'Todo Equipamento MULTCLEAN está garantido contra defeito de funcionamento. Em caso de defeito nunca deverá ser aberto o Equipamento pois a garantia cessará. No caso de ocorrer rompimento de algum lacre, eventuais defeitos apresentados no Equipamento serão de inteira responsabilidade da Locatário. Esta Garantia não se aplica à queima de motores elétricos dos equipamentos locados.', 1)}
${C('7.3', 'No caso de perda, roubo ou extravio do equipamento locado o Locatário se obriga a indenizar a MULTCLEAN pelo valor de mercado do Equipamento novo, não se aceitando em hipótese alguma a substituição do equipamento por outro, mesmo sendo semelhante ao locado.', 1)}
${C('7.4', 'No caso de quebra ou avaria do Equipamento locado o mesmo deverá ser consertado em oficina técnica autorizada do fabricante, não se aceitando conserto ou reposição de peças por terceiros, e o custo será por conta do locatário.', 1)}
${T(8, 'Da Insolvência da Locatária')}
${C('8.1', `Se a ${TO} não efetuar qualquer dos pagamentos devidos em razão do presente contrato, ou por outro qualquer contrato que tenha com a ${M}, ou ainda se vier a ter títulos protestados, apontados a protesto, considerado insolvente por ato judicial, entrar em concordata ou em processo de falência, ação executiva, sequestro ou outro qualquer procedimento semelhante por parte de seus credores, que, a critério exclusivo da ${M}, possa prejudicar suas relações comerciais ou as garantias de cumprimento e execução do contrato, a ${M} poderá, a seu critério ou opção, rescindir o presente contrato, independente de qualquer aviso ou notificação na forma e condição do presente contrato.`)}
${T(9, 'Rescisão do Contrato e da Tolerância')}
${C('9.1', 'Caso uma das partes não dê integral e perfeito cumprimento a todas as obrigações que assume no presente contrato, ou ainda se não as cumprir no tempo próprio, a parte inocente poderá, a seu exclusivo critério e independente de qualquer aviso ou notificação prévia, rescindir o presente contrato mediante simples comunicação por carta registrada ou protocolada.')}
${C('9.2', `Caso a ${M} deixe de exigir o cumprimento pontual e integral de qualquer das obrigações decorrentes deste contrato, ou deixe de exercer qualquer direito ou faculdade que lhe seja atribuída, tal fato será interpretado como mera tolerância e a título de liberalidade e não importará na renuncia aos direitos e faculdades não exercidos, nem em precedente, novação ou renovação de quaisquer cláusulas ou condições do presente contrato, que para os efeitos, continuará em pleno vigor.`)}
${T(10, 'Geral')}
${C('10.1', `As responsabilidades e obrigações da ${M}, estabelecidas no presente contrato, são exclusivamente para com a ${TA}, não se estendendo, de nenhuma forma, a qualquer terceiro, ainda que este tenha contrato de qualquer natureza com a ${TA}.`)}
${C('10.2', 'O presente contrato obriga os contratantes, seus herdeiros e sucessores.')}
${C('10.3', `Fica eleito o foro desta cidade de Anápolis, Estado de Goiás, com expressa exclusão de qualquer outro foro, para solução de qualquer dúvida oriunda do presente contrato, renunciando a ${TA} a qualquer outro foro, por mais privilégios que tenha ou possa ter.`)}
<p>E por estarem justos e contratados, assinam o presente em 02 (duas) vias de igual teor e para um só efeito, ficando estas cláusulas e condições como parte integrante do pactuado.</p>
<p class="dt"><b>Anápolis, ${dt ? +dt[2] : '<i class="ln" style="width:9mm"></i>'} de ${dt ? MES[+dt[1] - 1] : '<i class="ln" style="width:20mm"></i>'} de ${ano}</b></p>
<div class="as"><div>Representante<br>MULTCLEAN</div><div>Cliente<br>LOCATÁRIO</div></div>
<div class="ca"><img src="${esc(L.logo)}" alt=""><div><h1 class="m">CANHOTO DE DEVOLUÇÃO</h1>
<p>Locatário: ${campo(d.nome, 60)} <span>Receptor: <i class="ln" style="width:44mm"></i></span></p>
<p>Data da locação: ${campo(br(d.data), 24)} <span>Data da devolução: <i class="ln" style="width:26mm"></i></span> <span>Dias em atraso: <i class="ln" style="width:14mm"></i></span></p>
<p>Valor Total: <i class="ln" style="width:92mm"></i></p></div></div></section>`;
  }
  const CSS = `@page{size:A4;margin:0}*{box-sizing:border-box}html,body{margin:0;background:#D9DEE8;color:#000;font:9pt/1.22 "Times New Roman","Liberation Serif",Tinos,serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.pg{position:relative;width:210mm;height:297mm;margin:6mm auto;padding:7mm 10mm 6mm;background:#fff;overflow:hidden;break-after:page}.pg:last-child{break-after:auto}
.lg{display:block;height:19mm;margin:0 auto 5mm}p{margin:0 0 2.3mm;text-align:justify}h1{margin:0 0 3.5mm;text-align:center;font-size:12pt;text-decoration:underline}h1.m{margin:4mm 0 3mm;font-size:10pt}
h2{margin:0 0 2.1mm;font-size:9pt}h2 span{display:inline-block;min-width:8mm}.g{font-size:10pt;line-height:1.35;margin-bottom:3.4mm}.no{text-align:right;font-size:10pt}
.c{padding-left:6.4mm;text-indent:-6.4mm}.f{font-weight:700}.v{font-weight:700;text-decoration:underline;text-underline-offset:2px;overflow-wrap:anywhere}.ln{display:inline-block;height:1em;border-bottom:1px solid #000;vertical-align:baseline;text-indent:0}
.pgto span{margin-right:6mm;white-space:nowrap}.cx{display:inline-block;width:3.4mm;height:3.4mm;margin-right:1mm;border:1px solid #000;font:700 9pt/3mm Arial,sans-serif;text-align:center;text-indent:0;vertical-align:-.4mm;overflow:hidden}
.dt{margin:6mm 0 0;font-size:10pt}.as{display:grid;grid-template-columns:60mm 60mm;justify-content:space-around;margin-top:15mm;text-align:center;font-size:10pt}.as div{padding-top:1.5mm;border-top:1px solid #000}
.ca{position:absolute;left:0;right:0;bottom:5mm;display:grid;grid-template-columns:34mm 1fr;gap:5mm;align-items:center;padding:3mm 10mm 0;border-top:.7mm dotted #000}.ca img{width:34mm}.ca h1.m{margin:0 0 2mm}.ca p{margin:0 0 2mm;font-size:10pt;text-align:left}.ca span{margin-left:3mm;white-space:nowrap}
.bt{position:sticky;top:0;z-index:2;display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;justify-content:center;padding:12px;background:#243670;color:#fff;font:15px/1.35 system-ui,sans-serif}.bt button{min-height:46px;padding:0 24px;border:0;border-radius:99px;background:#167A4B;color:#fff;font:700 16px system-ui,sans-serif;cursor:pointer}
@media screen and (max-width:820px){.pg{zoom:.46}}@media print{html,body{background:#fff}.bt{display:none}.pg{margin:0}}`;
  // página pronta para imprimir. lista = um contrato por máquina; vias = 1 ou 2
  const pagina = (lista, L, vias) => `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Contrato ${esc(lista[0].numero || '')} ${esc(lista[0].nome || '')}</title><style>${CSS}</style></head><body><div class="bt"><span>Confira os dados. ${vias > 1 ? 'Saem 2 vias, com 2 folhas cada.' : 'Sai 1 via, com 2 folhas.'}</span><button type="button" onclick="print()">Imprimir</button></div>${lista.map(x => Array(vias || 2).fill(via(x, L)).join('')).join('')}</body></html>`;
  return { pagina, PAG };
})();
