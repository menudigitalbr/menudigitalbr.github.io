# Grupo Mult (MultClean + MultSeg)

Site do grupo com duas lojas que usam o mesmo código. Tudo que muda entre elas fica em `multclean/config.js` e `multseg/config.js`.

| Página | Endereço |
|---|---|
| Site do grupo | `/grupomult/` |
| MultClean | `/grupomult/multclean/` |
| MultSeg | `/grupomult/multseg/` |
| Painel do grupo | `/grupomult/painel/` |
| Painel de cada loja | `/grupomult/multclean/painel/` e `/grupomult/multseg/painel/` |

## Quando chegar um inventário novo do Saurus

1. `cd grupomult`
2. `node ferramentas/atualizar-inventario.js planilha.xlsx --conferencia conferencia.xlsx`
   (precisa do pacote `xlsx`; o script usa a cópia em `comum/xlsx.full.min.js`)
3. Ler o resumo na tela: novos, que saíram, preços que mudaram, sem preço, repetidos e a classificar.
4. Publicar `dados/multclean.json` e `dados/multseg.json`.

Para corrigir nome, tipo ou loja: preencher as colunas "Corrigir tipo", "Corrigir nome" e "Ocultar" da conferência e rodar de novo com `--correcoes conferencia.xlsx`.
Sem computador: painel de qualquer loja > Catálogo > Escolher planilha. Mostra o que mudou e deixa baixar os dois arquivos.

**A planilha do Saurus e a conferência têm custo. Nunca publicar aqui.** Os arquivos em `dados/` levam só código, nome, preço de venda, código de barras e unidade.

## Regras confirmadas pela loja (22/12/2026)

- As duas lojas ficam em Anápolis. Sem pedido mínimo. Entrega grátis a partir de R$ 100,00; abaixo disso, taxa pela distância até a loja: 5 km = R$ 8, 10 km = R$ 12, 15 km = R$ 15. **O cliente nunca vê distância:** ele escolhe o bairro na lista (`comum/endereco.js`, nomes do Decreto municipal nº 51.371/2025). Bairro sem taxa, distrito ou “Não encontrei meu bairro” = frete “a confirmar”: o pedido entra com `frete_pendente`, sem código Pix, e a loja informa o valor no cartão. As taxas se preenchem em Ajustes > Taxa de entrega por bairro.
- **Endereço padronizado:** CEP, cidade, bairro, rua, número e complemento em campos separados (`ENDERECO.campos`), com a escrita arrumada sozinha (Av., Qd., Lt., S/N). Não voltar para um campo só. Ao mudar regras de entrega no `config.js`, aumentar `entrega.rev`.
- Descartáveis e embalagens são da MultSeg.
- Hospitalar e procedimentos são da MultSeg.
- Ferragens e manutenção (elétrica, hidráulica, fitas, pintura, ferramentas, cadeados e utilidades) são da MultSeg.
- Doces, balas e chocolates não são mais vendidos: ficam no cadastro, fora do site (`FORA_DO_SITE` em `comum/motor.js`). No painel aparecem em Produtos > Ocultos.
- Agendamento só a partir do dia seguinte e por período (manhã ou tarde), sem hora exata: há um entregador só, e as indústrias demoram para receber. "O quanto antes" vale também com a loja fechada e mostra a data: entrega até o próximo dia útil; retirada em cerca de 2 horas ou, se não der tempo antes de fechar, no próximo dia útil pela manhã. O pedido guarda `periodo` (`manha`/`tarde`) e `agendado_para` (começo do período).

## Identidade visual

A mesma de https://grupomult.carrd.co: azul `#243670` e `#28378C` no grupo, ciano `#1DA8E1` na MultClean, amarelo `#ECB122` na MultSeg, títulos em Google Sans e textos em Gothic A1 (arquivos em `comum/fontes`). Logos em SVG na pasta `img/`, redesenhadas a partir das imagens do site; se a loja mandar os arquivos originais, trocar mantendo o nome.

## Sobre nós (pedido da dona, 28/12/2026)

- Fica só na página do grupo (`index.html`, `#sobre`), abaixo das duas lojas: quem entra para comprar vê as lojas primeiro. O botão "Sobre nós" só desliza a página até a seção, que continua lá embaixo (de dentro de uma loja, `../#ir-sobre` abre a página do grupo e desliza). Ele aparece no topo da página do grupo, na barra azul de cada loja (celular e computador, pedido da dona) e no rodapé das lojas. Não pôr ao lado do botão "Pedido": essa faixa acompanha a tela e é da busca e da compra.
- Os textos partem do que a dona escreveu em grupomult.carrd.co. Não inventar ano de fundação, número de clientes nem de funcionários.
- Fotos de "Conheça nossa estrutura": pôr em `img/estrutura/` e listar em `FOTOS`, no fim do `index.html` (a principal primeiro; 5 fecham o quadro certinho). Com a lista vazia, o quadro não aparece.
- "Abrir no mapa" e "Como chegar" (pedido do Renato, 29/12/2026): na página do grupo e dentro das lojas, no celular e no computador, abrem a janela "Abrir com", só com os nomes: Google Maps, Waze, Mapas da Apple (só em aparelho da Apple) e Uber. Site não consegue saber quais aplicativos a pessoa tem. Endereço, link e coordenadas de cada loja ficam em `comum/mapas.js`: mudou de endereço, trocar lá, no `index.html` e no `config.js`.

## Jeito de escrever as telas

O cliente pode não ter nenhum costume com site. Todo botão tem palavra (nada de "+" ou ícone sozinho), um passo de cada vez e sempre um "Voltar" ou "Fechar" escrito.

## Letras e movimento (Renato, 29/12/2026)

- Só a primeira palavra com maiúscula ("Ver detalhes", "Fale conosco"). Nada em caixa alta, com uma exceção pedida pelo Renato: "ENTRAR NA MULTCLEAN" e "ENTRAR NA MULTSEG".
- Movimento curto (até 0,3 s) e só para mostrar de onde a tela veio: avançar entra da direita, voltar entra da esquerda, janelas sobem ao abrir e descem ao fechar. Fica no fim do `comum/loja.css`, em `comum/movimento.js` e em `comum/mapas.js`, e desliga sozinho para quem reduz o movimento no aparelho.

## Orçamento em PDF (pedido da Anna, 29/12/2026)

- “Login” > “Pedir orçamento” abre o mesmo catálogo em **modo orçamento** (`?orcamento` no endereço; a loja pode mandar esse link pronto). O normal é sempre pedido: o modo vale só na aba e termina ao gerar o PDF, tocar em “Sair” ou abrir a loja de novo. Carrinho separado, sem aluguel, cupom, “se faltar”, entrega nem pagamento. No pedido comum, um link discreto leva os produtos para o orçamento.
- A empresa digita os dados uma vez; ficam em `gm-empresa`, só no aparelho. Sem consulta automática de CNPJ (Renato, 29/12: não usar serviço que não seja oficial; a consulta do Serpro é paga e exige e-CNPJ).
- O resultado é um **link com validade** (`orcamento/#...`), e não o PDF anexado. O PDF é gerado no aparelho de quem abre, por `comum/orcamento.js` (biblioteca jsPDF, licença MIT). Validade, inscrição estadual e frete: `config.js > loja.orcamento`.
- **Frete:** mesma regra do pedido (`ORCAMENTO.taxa`): retirada sem frete, taxa do bairro, grátis a partir de `entrega.gratisAcima`. “Fora de Anápolis” fica a combinar e a loja põe o valor ao avaliar.
- **Página do orçamento:** linha de acompanhamento (Orçamento pronto, Em avaliação, Aprovado) e **um botão principal por etapa** (Renato, 29/12). “Enviar para a loja” abre direto a conversa da loja; a resposta dela abre direto o número informado no orçamento.
- **Desconto nunca sai sozinho:** antes de enviar, o cliente pode pedir no total ou em quantos produtos quiser. A loja define em cada produto, no total ou nos dois.
- **Aprovado vira pedido:** “Fazer pedido” abre a loja com `?deorcamento`, e o pedido segue as etapas de sempre (se faltar, dados, nota fiscal, pagamento). Produtos, desconto e frete ficam travados (`ORCAMENTO.paraPedido`). O orçamento sai da Pré-venda e o pedido entra com “Veio do orçamento nº”. No painel, “Criar pedido” faz o mesmo quando o cliente aprova por telefone ou em outro aparelho.
- Para aprovar, a loja precisa informar o frete e os preços que faltarem, para o pedido nascer com valor fechado. A nota vem marcada, com os dados da empresa; continua sendo emitida no Saurus depois do pagamento.
- **Limite da prévia:** sem servidor, os dados e a situação vão dentro do link. No painel, “Adicionar orçamento recebido no WhatsApp” lê a mensagem colada; ao aprovar, sai um link novo para o cliente. Alguém que entenda de código consegue alterar um link: conferir antes de aceitar. Na versão Cloudflare: guardar no servidor, link curto que vence de verdade, situação atualizada sozinha, numeração em sequência e e-mail automático.
- O NCM vem da planilha do Saurus para `dados/ncm.json`. O CST não vem na planilha.
- No lançamento: apagar `previa` em `loja.orcamento` e confirmar com a dona a validade e a inscrição estadual da MultSeg.

## Onde mexer

- Explicação que aparece na janela do produto: `comum/descricoes.js` (texto por tipo) ou, para um produto só, painel > Produtos > Explicação para o cliente.

- Corredores, tipos e regras de separação: `comum/motor.js`. O campo `loja` do corredor decide em qual empresa ele aparece.
- Na tela, o corredor se chama **categoria** (“Compre por categoria”, pedido da dona em 23/12/2026). No código continua `corredor`/`depto`.
- Dentro da categoria, mais de 6 tipos viram carrossel com setas (`telaCorredor` em `comum/catalogo.js`); até 6 ficam todos à vista.
- Aluguel de enceradeira (só MultClean): `multclean/config.js > aluguel` (diária, tamanhos, produtos que vão junto). Tela `#/aluguel` em `comum/catalogo.js`. Máquinas 220 V, **só retirada na loja** (com aluguel no pedido, a entrega fica desligada e não há conta de frete grátis) **sem caução**, **sem boleto** (com aluguel no pedido, o boleto fica desligado no site, no acompanhamento e no painel) e com contrato assinado na retirada. Quem aluga informa CPF ou CNPJ, endereço, CEP e cidade (`pedido.locacao`), e o painel tem o botão “Contrato do aluguel”, que abre o contrato preenchido para conferir e imprimir em 2 vias (`comum/contrato.js`: mesmo texto do Word da loja, com o endereço da sede nova; se a loja mudar o contrato, mudar lá). O número segue do último impresso neste aparelho (o resumo do contrato está em `aluguel.notas`: diária da retirada até a devolução, dias a mais cobrados, quebra, perda e roubo por conta do cliente, queima do motor sem garantia). No pedido, a quantidade é o número de diárias e o item leva `al: 1`; não tem código do Saurus e sai em branco na planilha.
- Visual das lojas: `comum/loja.css` e `ferramentas/modelos/`. Depois de mudar um modelo: `node ferramentas/montar-paginas.js 2` (aumentar o número a cada publicação).
- Fotos: pôr em `fotos/` com o código do Saurus ou de barras no nome e rodar `node ferramentas/fotos.js`.
- Pedidos: cada loja guarda os seus (`gm-multclean-*` e `gm-multseg-*`). Cada item leva o ID do Saurus, o código de barras e a unidade, prontos para a integração.

## Painel (pensado para quem nunca usou um sistema)
- Cinco partes: Pré-vendas (termo que a loja já usa: manter), Em andamento, Produtos, Histórico e Ajustes. Em Ajustes, cada assunto abre em uma tela só dele.
- Cada pedido mostra um "Agora" com o que fazer e **um** botão verde. O resto fica em "Mais opções". Todo passo tem "Desfazer".
- Ações que não dá para desfazer passam por `pergunta()` (cancelar, trocar a chave Pix, apagar pedidos).
- Os textos da tela mudaram, os nomes internos não: status (`pre_venda`, `novo`, `preparo`...) e as colunas da planilha do Saurus (`STATUS_ERP`, `PAY_ERP`) continuam iguais por causa da integração.
- Cancelar pedido: pede o motivo e abre o WhatsApp com o aviso pronto para o cliente (a pessoa confere e envia). Motivos em `comum/cancelamento.js`; o acompanhamento mostra o mesmo motivo. Dá para desmarcar o aviso; aí o pedido fica com "O cliente ainda não foi avisado".
- Mensagens automáticas: textos padrão em `comum/mensagens.js`; a loja edita em Ajustes > Mensagens automáticas (por loja, só guarda o que mudou, em `loja.mensagens`). Os dados entre chaves, como `{cliente}`, são trocados pelos do pedido.
- Pix: o copia e cola é o BR Code estático do Banco Central, montado no próprio site (sem empresa no meio). A chave fica em `loja.pix` no `config.js`. As duas lojas têm chave por e-mail, informada pela dona em 22/12/2026 (a da MultSeg é do Sicoob). Se `chave` ficar vazia, o site não mostra código e diz que a loja envia a chave pelo WhatsApp. **O CNPJ não é chave de nenhuma das duas.** A baixa é conferida pela loja no app do banco. Formato da chave em `comum/pix.js`.
- No pedido do cliente, "enviado" só aparece depois que a pessoa confirma que tocou em enviar no WhatsApp.

## Produto em falta (pedido da dona, 23/12/2026)
- Na aba Produtos do pedido, embaixo de cada item (como no iFood; a dona pediu para sair do pagamento), o botão “Se faltar” abre a janela com três caminhos: **A loja escolhe um item similar**, **Retirar do pedido** ou um **substituto** que o cliente aponta entre os 6 mais parecidos. “Usar esta escolha em todos os produtos” vale para os dois primeiros. **Não existe escolha automática e ela é obrigatória** (dona, 28/12/2026): sem ela, “Continuar” não passa da etapa 1 e leva até o que falta. Com 2 ou mais produtos sem escolha, um quadro no topo resolve todos com um toque.
- Enquanto o cliente não escolhe, a caixinha fica **amarela** com “Escolher”; depois fica discreta, com ✓ e “Alterar”. Veio do teste da dona com um cliente em 23/12/2026: ele não viu essa parte.
- Mesmo motivo no nome: quando os dados vêm do último pedido, a etapa “Seus dados” pergunta em amarelo “Este pedido é para Fulano?”, e o resumo do pagamento mostra “Pedido em nome de”.
- Guardado em `itens[].falta` (`similar`, `retirar` ou `trocar`, este com `itens[].sub`). “Retirar do pedido” aparece como **Reembolsar valor** quando o pagamento é Pix, porque já foi pago; o nome muda sozinho se o pagamento mudar. Textos em `comum/falta.js`.
- No painel, botão **Faltou** em cada item até a separação: quantidade que faltou, troca por outro produto ou retirada, aviso pronto no WhatsApp e “Marcar como esgotado no site”. Tem “Desfazer”. Se for o único produto, leva ao cancelamento.
- Registro em `pedido.faltas`; se já foi pago, o valor a devolver fica em `pedido.reembolso`, com lembrete no pedido até tocar em “Já devolvi”.
- Quando falta produto, o cliente não perde cupom, entrega grátis nem prazo do boleto. Na troca, vale o preço do produto enviado: **se for mais caro, o cliente paga a diferença** (dona, 23/12/2026), e a mensagem avisa; se for mais barato, o total diminui. Pedido já pago: a diferença a receber fica em `pedido.cobranca`, com lembrete até tocar em “Já recebi”, e o acompanhamento mostra o Pix só desse valor. A loja pode mudar o preço na hora para não cobrar.
- Na versão Cloudflare, repetir estas regras no servidor.

## Linguagem das telas
- Simples não é infantil: usar os termos comuns de loja virtual (Mercado Livre, iFood, Shopee): Remover, Excluir, Editar, Adicionar, Aplicar, Agendar, Esgotado, Ocultar, Descrição, Categoria, Aguardando pagamento, Em separação, Pronto para retirada, Pausar loja, Backup.
- Remover/excluir sempre com o ícone de lixeira. No pedido do cliente, a lixeira vem com a palavra "Remover".
- "Pré-venda" é o termo da loja: usar no painel.

## Pagamento (regras da loja, 22/12/2026)
- Cartão só na entrega ou na retirada. Não há cartão online.
- Boleto só para CNPJ e a partir de R$ 250,00: 250 a 299,99 = 14 dias; 300 a 449,99 = 21 dias; 450 ou mais = 28 dias. Conta o valor dos produtos menos o desconto.
- Regras em `comum/boleto.js` + `config.js > loja.boleto`; a loja muda em Ajustes > Boleto. Na versão Cloudflare, repetir a mesma conta no servidor.
- Todo boleto entra como pré-venda e depende da aprovação da loja. O cliente já escolhe a segunda opção de pagamento; "Não aprovar" troca para ela e abre o WhatsApp com o aviso, sem citar o motivo.
- Para escolher boleto, o cliente marca que autoriza a análise do CNPJ e que o boleto pode não ser aprovado (`boleto.autorizou_em`).
- A loja não usa link de pagamento.
- Horário das duas lojas: segunda a sexta, 8h às 18h. Sem atendimento no sábado.
- O painel avisa se o CNPJ já teve boleto aprovado pelo site. Não guardar consulta de crédito nem motivo de recusa.

## Nota fiscal (pedido da dona, 23/12/2026)
- **A nota é emitida no Saurus, nunca por modelo:** a chave de acesso e o protocolo vêm da Sefaz. O painel só recebe o PDF pronto. Regra da loja: a nota sai depois do pagamento confirmado (ou do boleto aprovado).
- No pedido, “Quero nota fiscal” abre CPF ou CNPJ, nome, endereço, CEP, cidade, inscrição estadual e como receber (WhatsApp ou e-mail). Com aluguel, usa os dados do contrato. Fica em `pedido.nf`.
- No painel, aba **Financeiro**: Pendentes, Aguardando pagamento e Enviadas. Passos: carregar o PDF, enviar, confirmar que enviou. O mesmo quadro aparece no cartão do pedido. Quem pediu a nota depois entra por Mais opções > Pedir nota fiscal.
- Ao carregar, `comum/nota.js` lê o PDF (`comum/pdfjs`, só baixado nessa hora) e confere a chave de acesso, o CNPJ da loja, o CPF ou CNPJ do cliente e o total. Se algo não bate, pergunta antes de usar. Se o total do pedido mudar depois, pede uma nota nova; se o pedido for cancelado, lembra de cancelar no Saurus.
- Prévia: o PDF fica guardado só no aparelho (IndexedDB `gm-notas`) e não entra no backup. No celular, compartilhar já leva o PDF; no computador, o PDF é baixado e a pessoa anexa na conversa ou no e-mail, que abre no Outlook/Hotmail ou no Gmail do navegador (o `mailto` só abria o Edge vazio).
- Na versão Cloudflare: PDF e XML no R2, e-mail saindo do painel com os anexos, link privado da nota no WhatsApp e login próprio do financeiro. Ver se a API do Saurus devolve a nota pronta: aí não precisa carregar à mão.

## Área da empresa (`conta/`, teste)

Demonstração do login pedida pela Anna em 29/12/2026, só para quem pede orçamento; o pedido comum segue sem login. **É a única entrada para o orçamento** (a Anna preferiu ao botão “Solicitar orçamento”, que saiu em 29/12, versão 52): login, “Pedir orçamento”, escolha da loja. No fim do pedido, “Gerar orçamento em PDF” só aparece para quem já entrou. O link direto `/?orcamento` continua funcionando. **Não protege nada:** o código aparece na tela e os orçamentos são os deste aparelho. Na versão Cloudflare, o código é gerado e conferido no servidor (validade curta, limite de tentativas) e os orçamentos ficam no banco, por CNPJ. O botão “Login” abre antes um cartão que explica para que serve (`comum/login.js`). Para tirar tudo, apagar a pasta, esse arquivo e os quatro links (topo e rodapé da loja, linha do celular e página do orçamento).

## Voltar uma versão

A versão 48 (`126acee`) é a última antes dos campos de endereço, da lista de bairros e da abertura mais leve no celular. Para voltar: `git revert` do commit da versão 49 e publicar com um número de versão novo, maior que o atual, para o celular do cliente não ficar com arquivo antigo.

O painel é usado no computador (Renato, 29/12/2026): no celular ele só precisa abrir e funcionar, sem ajustes finos.
