# Bulldog Rock Bar

[Abrir a prévia no GitHub Pages](https://rafaelalves021.github.io/Bulldog-Rock-Bar/)

Prévia comercial em português para um bar de rock em Jacarepaguá, Rio de Janeiro. O site usa HTML, CSS e JavaScript sem etapa de compilação. Todo o conteúdo visual e todas as bibliotecas estão no projeto. O mapa, as rotas, as redes sociais e os canais de atendimento usam serviços externos.

[Prévia em computador](docs/desktop.jpg) · [Prévia em celular](docs/mobile.jpg) · [Agenda](docs/agenda.jpg) · [Imagens e créditos](docs/creditos.md)

## Como apresentar

1. Abra a pasta no VS Code.
2. Clique com o botão direito em `index.html` e escolha **Open with Live Server**. Também é possível abrir o arquivo diretamente no Chrome para uma inspeção visual.
3. Use a URL do servidor local ou do GitHub Pages para testar os links de evento. Para enviar links a outras pessoas, use um endereço público que elas possam acessar.
4. A abertura toca uma vez por sessão, sem áudio. Para revê-la, abra a página inicial em uma nova sessão de navegação privada. A opção de movimento reduzido do dispositivo desativa a abertura. O interruptor Backstage mantém a preferência no navegador.

A agenda de demonstração usa **17 a 20 de dezembro de 2026**. Os ingressos saem da agenda quando a casa encerra cada noite no Rio de Janeiro. Depois do último evento, as chamadas levam ao Instagram. Para apresentar em outra semana, cadastre novas datas aprovadas pela casa. Não há relógio fictício.

## Publicação no GitHub Pages

1. Crie ou selecione um repositório para o projeto. Envie o conteúdo da pasta com `index.html`, `.nojekyll`, `assets/`, `css/` e `js/` na raiz. Pode manter `docs/` e o README para referência.
2. Em **Settings → Pages → Build and deployment**, selecione **Deploy from a branch**, a branch do projeto, por exemplo `main`, e a pasta `/ (root)`. Salve.
3. Abra o endereço indicado pelo GitHub após a publicação. Teste no celular, inclusive um link direto como `#evento-klinsh-pe-de-cabra-171226`. Os caminhos dos recursos partem do diretório do site.
4. Até a aprovação, mantenha `<meta name="robots" content="noindex, nofollow">`. Essa instrução pede aos buscadores que ignorem o site. Qualquer pessoa com acesso à URL pública ainda pode vê-lo. Para liberar a indexação, remova essa linha ou use `index, follow` e publique a alteração.
5. O link canônico e as propriedades `og:url` e `og:image` usam o endereço do GitHub Pages. Se a casa adotar um domínio próprio, ajuste esses três endereços em `index.html`.

## Arquivos de manutenção

| Arquivo | Conteúdo |
| --- | --- |
| `index.html` | Textos institucionais, marca, seções, SEO e dados estruturados |
| `js/config.js` | Horários, contatos, números, depoimentos, cardápio, galeria e sugestões de música |
| `js/eventos.js` | Programação, confirmações, cores e ingressos |
| `js/horarios.js` | Relógio da casa e virada da noite |
| `js/agenda.js` | Filtros, detalhes, calendário, compartilhamento e próximo evento |
| `js/main.js` | Navegação, formulário, funcionamento, cardápio, galeria e Loukokê |
| `js/animations.js` | GSAP, ScrollTrigger, progresso e Backstage |
| `css/` | Estilos principais, adaptações de tela e movimento |

## Agenda e ingressos

Duplique um objeto em `js/eventos.js`, separando-o do anterior por vírgula. Mantenha as aspas, os colchetes e as chaves.

- Dê a cada evento um `id` único, sem espaços ou acentos. O endereço compartilhado termina em `#evento-` seguido desse identificador. Evite mudar IDs já divulgados.
- Preencha `titulo`, `descricao`, `data` no padrão `AAAA-MM-DD` e `imagem` com caminho relativo ao HTML. Prefira uma foto horizontal com o assunto centralizado.
- Em `categoria`, escolha `shows` ou `karaoke`. As opções de `cor` são `vermelho`, `papel`, `preto` e `ambar`.
- Use `HH:MM` em `abertura` e `encerramento`. Um horário final inferior ao de abertura pertence ao dia seguinte. Meia-noite é `00:00`.
- Mantenha `horarioShow: null` até a confirmação da apresentação. Um valor como `'00:30'` em uma noite das 19h às 02h indica o dia seguinte. O site habilita o arquivo de calendário e, para o próximo evento, a contagem até o show. O arquivo usa o fechamento da casa como limite final. O show precisa começar dentro do período de funcionamento.
- Para cada URL oficial de venda, preencha `linkIngresso`. Uma string vazia usa a central oficial configurada em `bar.central`.
- `confirmado: false` oculta o evento. Os quatro itens da prévia usam `true` para demonstrar a agenda fornecida. Valide a programação antes da publicação. O horário de cada banda continua pendente.
- A agenda ordena os itens automaticamente. Eventos encerrados mantidos no arquivo continuam acessíveis pelo link direto com indicação de encerramento e sem venda. Sem eventos futuros confirmados, a página orienta a conferir o Instagram.

## Horários e localização

Edite `bar.horarios` em `js/config.js` na ordem de domingo a sábado. Use `null` para um dia fechado ou um par de strings como `['19:00', '02:00']`. Confira também `bar.numeros.noites`. A tabela, o indicador e o resumo do rodapé usam o horário de Brasília em `America/Sao_Paulo`, mesmo para visitantes em outro fuso.

Os horários semanais controlam o aviso de funcionamento. A agenda tem horários próprios por evento. Confira ambos quando uma data especial tiver funcionamento diferente. **Confirme a grade semanal com a casa antes da publicação definitiva.** Para mudar o endereço, ajuste `bar.endereco`, `bar.avaliacoes`, o endereço no HTML, o JSON-LD e as referências em `js/agenda.js`.

## Reservas e WhatsApp

O formulário valida nome, data atual ou futura, quantidade inteira positiva e tipo de comemoração. O visitante revisa e copia o texto, abre o Linktree e escolhe o WhatsApp. A solicitação só chega à casa quando o visitante envia a mensagem. Nenhuma reserva é confirmada automaticamente. O site não armazena os dados do formulário.

Quando o número for validado, preencha `bar.whatsapp` em `js/config.js` com os dígitos do país, DDD e número, sem símbolos ou espaços. O botão de envio abrirá o WhatsApp com o texto preparado. Volte a usar uma string vazia para encaminhar ao Linktree. As ações de compartilhamento nativo e de cópia dependem das permissões do navegador. A seleção manual do texto é a alternativa.

## Cardápio, imagens e avaliações

- Para um PDF, salve o arquivo na pasta `assets/` e informe seu caminho, como `assets/cardapio.pdf`, em `bar.cardapio`. Também é possível informar a URL de um destaque oficial. Sem valor, abre o Instagram do Bulldog.
- Para atualizar o conteúdo interativo, altere `bar.categorias`. Cada item tem nome, foto, texto e descrição acessível. A foto usa o nome do arquivo em `assets/images/` sem `.webp`. O controle e a imagem são sincronizados pelo Swiper.
- Substitua fotos por WebP otimizados mantendo os nomes ou atualize os caminhos no HTML, CSS e nos arquivos de dados. Ajuste os textos alternativos para refletir as novas imagens. Para a capa, prefira uma composição 16:9 com o músico à direita. Atualize `show.webp`, `show-mobile.webp` e `capa.jpg`. Teste os recortes em celular.
- A galeria usa pares de nome da foto e descrição em `bar.galeria`. As fotos, a fachada, o palco e os artistas são ilustrativos. Os créditos e a origem da mascote estão em [docs/creditos.md](docs/creditos.md).
- A marca usa o avatar oficial com um recorte SVG no bloco `#mascot` do HTML. Para trocar por um arquivo transparente, substitua o conteúdo desse símbolo por uma imagem ajustada ao seu `viewBox` e atualize o favicon. O selo e as demais aplicações herdam a troca.
- Edite `bar.numeros` para atualizar os indicadores. Para incluir outros depoimentos reais, acrescente objetos com `autor`, `estrelas` e `trecho` em `bar.depoimentos`. As estrelas pertencem à avaliação individual.
- Para retirar a assinatura, remova o link para o perfil do desenvolvedor em `.credits` no rodapé.

## Aprovação do cliente

- [ ] Validar ano, datas, bandas, grafias, horários de shows, abertura, encerramento e URLs oficiais de ingressos.
- [ ] Confirmar dias de funcionamento, faixa de gasto por pessoa, endereço, Instagram e central de atendimento.
- [ ] Confirmar número oficial para contato direto, cardápio e repertório de karaokê.
- [ ] Validar a autorização da marca e fornecer fotos da casa, das atrações e dos produtos com direitos de publicação.
- [ ] Revisar os números de seguidores e avaliações, o depoimento e o link do perfil no Google Maps.
- [ ] Rever os avisos de prévia, definir o domínio público, atualizar o Open Graph e liberar a indexação após aprovação.


## Entrega e verificação local

O arquivo local `bulldog-rock-bar.zip` contém os recursos de publicação na raiz e fica fora do controle de versão. O GitHub Pages publica a partir da raiz da branch `main`. Para atualizar a página, envie os arquivos editados para essa branch.

Teste local em 16/12/2026 com Chrome e servidor estático em subdiretório. As larguras verificadas foram 320, 360, 375, 390, 430, 768, 1024, 1366, 1440 e 1920 px, além de larguras intermediárias. Os testes de calendário e contagem usaram temporariamente um show às 00h30 em ambiente de teste. Os horários do arquivo entregue seguem pendentes.

| Lighthouse 12.8.2 com compressão HTTP | Celular | Computador |
| --- | ---: | ---: |
| Desempenho | 93 | 98 |
| Acessibilidade | 100 | 100 |
| Boas práticas | 100 | 100 |
| SEO | 63 | 63 |

O único item reprovado em SEO foi o bloqueio intencional de indexação. O desempenho varia com o dispositivo e a hospedagem. Os testes não enviaram reservas ou compras.
