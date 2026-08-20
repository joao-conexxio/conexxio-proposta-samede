# LP Conexxio — Empresa de IA

Porte da landing page `site-ia/index.html` para Next.js 15 (App Router, static
export), com duas cenas 3D do Spline integradas.

Design e decisões: [docs/superpowers/specs/2026-08-03-lp-react-spline-design.md](docs/superpowers/specs/2026-08-03-lp-react-spline-design.md)

## Comandos

```bash
npm run dev         # desenvolvimento na raiz (sem basePath)
npm run build       # export estático em out/, com basePath /lps/empresa-de-ia
npm run typecheck
npm run posters     # regenera public/posters/ a partir das cenas Spline
npx tsx scripts/verify.mts   # verifica os portões de carga do Spline
```

## Deploy

**O servidor não precisa de Node.** O build gera `out/` com HTML, CSS, JS,
fontes e imagens: 44 arquivos, ~6 MB, nada mais. Node é usado só na sua máquina,
para gerar esses arquivos. Qualquer hospedagem que sirva arquivo estático
serve o site, incluindo hospedagem compartilhada (HostGator, Locaweb, cPanel).

Escolha o comando conforme onde o site vai morar:

```bash
npm run build         # subpasta: conexxio.com.br/lps/empresa-de-ia/
npm run build:raiz    # raiz do domínio: conexxio.com.br/
```

A diferença é o `basePath`. Errar isso é o modo mais comum de o site subir "sem
CSS": o HTML carrega e todo o resto dá 404 porque os caminhos apontam para o
lugar errado.

### Publicação automática (recomendado)

`.github/workflows/deploy.yml` publica no servidor **a cada push na branch `prd`**.
A `main` fica de fora de propósito: ela guarda a versão institucional e não deve
ir ao ar por acidente.

O workflow confere os tipos, gera o site e envia só os arquivos que mudaram, por
FTPS. Antes de funcionar, configure no GitHub, em
**Settings → Secrets and variables → Actions**:

| Onde | Nome | Valor |
|---|---|---|
| Secrets | `FTP_SERVER` | host de FTP da HostGator (ex.: `ftp.conexxio.com.br`) |
| Secrets | `FTP_USERNAME` | usuário de FTP |
| Secrets | `FTP_PASSWORD` | senha desse usuário |
| Variables | `FTP_DIR` | pasta de destino, com barra no fim (ex.: `public_html/lps/empresa-de-ia/`) |
| Variables | `BASE_PATH` | `/lps/empresa-de-ia` para subpasta, **vazio** para a raiz do domínio |

`FTP_DIR` e `BASE_PATH` são **variables**, não secrets: são caminhos, não
credenciais, e assim aparecem no log do deploy, o que ajuda a diagnosticar.

Crie um usuário de FTP só para isso no cPanel, com acesso limitado à pasta de
destino. Se a conta principal vazar, vaza a hospedagem inteira.

Três coisas que valem saber antes de ligar:

- **Todo push na `prd` vai ao ar.** É o objetivo, mas significa que um commit
  ruim publica sozinho. Trabalhe em outra branch e faça merge na `prd` quando
  quiser publicar.
- **`BASE_PATH` errado derruba o CSS.** O HTML carrega e todo o resto dá 404.
  O passo "Mostrar o destino" imprime o valor usado justamente para isso.
- **Se o FTPS falhar** por certificado, troque `protocol: ftps` para
  `ftps-legacy` no workflow. Só use `ftp` puro em último caso: sem TLS a senha
  trafega em texto claro.

### Envio manual, por cPanel ou FTP

1. `npm run build` (ou `build:raiz`)
2. Compacte o **conteúdo** de `out/`, não a pasta: `cd out && zip -r ../site.zip . `
3. No cPanel, Gerenciador de Arquivos, entre em `public_html/` (ou na subpasta
   de destino) e envie o zip
4. Extraia ali mesmo e apague o zip

Confira que o `.htaccess` foi junto. Ele vem de `public/.htaccess` e o
Gerenciador de Arquivos costuma esconder arquivos que começam com ponto: ative
"Mostrar arquivos ocultos" nas configurações. Sem ele o site funciona, mas sem
compressão e sem cache, o que pesa bastante no carregamento.

Por FTP funciona igual: envie o conteúdo de `out/` para a pasta de destino.

### O que o `.htaccess` faz

Compressão gzip, cache de um ano para os assets com hash no nome (`_next/static`
muda de nome a cada build, então nunca serve versão velha), revalidação do HTML
a cada visita, tipos MIME para `.woff2` e `.webp`, e o `404.html` do projeto no
lugar da página de erro genérica da hospedagem. O redirecionamento para HTTPS
está comentado; descomente depois de confirmar o SSL do domínio.

### Dependências externas

O site é estático, mas três coisas ele busca na rede em tempo de execução:
`prod.spline.design` (cena do hero), `my.spline.design` (radar) e um
`preconnect` para `fonts.gstatic.com`. As fontes em si são servidas do seu
domínio; o preconnect é só uma dica de conexão que o Next injeta e não baixa
nada. Se o Spline sair do ar, os posters estáticos assumem e a página continua
inteira.

## Pendências para você

### 1. Republicar o radar a partir do artboard animado

O radar está **funcionando ao vivo** por iframe da página publicada. Duas coisas
ainda dão para melhorar no próprio Spline, sem tocar em código:

**a) A cena publicada é a estática.** Medido: a página publicada não muda entre
quadros (diferença 0,000 em 5 amostras), mas reage ao ponteiro (1,275). O arquivo
tem dois artboards, `Radar Mask` e `Radar Mask - Animated`, e o Export está
apontando para o primeiro. Selecione **`Radar Mask - Animated`** na lista de
camadas antes de exportar.

**b) Dois toggles no diálogo Export mudam o resultado:**

| Toggle | Valor | Efeito |
|---|---|---|
| Logo | **No** | remove a marca d'água do Spline |
| BG Color | **Hide** | fundo transparente, dispensa o blend |

A URL publicada não muda, então basta reexportar: o site pega a versão nova
sozinho. Se preferir trocar a URL, ela fica em `scenes.radarEmbed` em
[`content/lp.ts`](content/lp.ts).

**Por que iframe e não `.splinecode`:** o Export deste plano oferece só Embed
Link, Image e Video. Não há export de código, e a página publicada embute a cena
no próprio bundle (os quatro formatos de ID prováveis para
`prod.spline.design/<id>/scene.splinecode` devolvem 403). O componente
`SplineScene` aceita os dois modos (`scene` para `.splinecode`, `embed` para
iframe), então migrar depois é trocar uma prop.

### 2. Marca d'água do Spline

Duas situações diferentes:

- **Hero** (modo `scene`, via runtime): o runtime desenha "Built with Spline"
  *dentro do canvas*. Não é nó de DOM, CSS não remove. Verifiquei: o `<body>` da
  página de teste só contém `<canvas>` e `<script>`. Paliativo aplicado: o canvas
  é esticado e o excedente recortado. Só some de verdade com plano pago.
- **Radar** (modo `embed`, via iframe): a marca é DOM dentro do iframe, também
  fora do alcance do nosso CSS por ser cross-origin. Mesmo paliativo de recorte,
  mas aqui o **toggle "Logo: No" resolve de graça**.

### 3. Conteúdo fictício ainda na página (BLOQUEIA a publicação)

As etiquetas `[SUBSTITUIR]` saíram da página. A faixa de logos de clientes
também: os nomes eram fictícios sob um título que os afirmava como clientes
reais, e a seção ficou só com os números.

**Ainda falta um bloco.** Não publique sem resolver:

| Onde | O quê | Risco |
|---|---|---|
| `resultados.quotes` | Marina C., Rodrigo A., Juliana P. | Depoimentos inventados com nome, cargo e cidade. Publicar isso é propaganda enganosa (CDC art. 37). |

Trocar por depoimentos reais com autorização, ou remover a seção `#resultados`
(e a entrada correspondente em `footer.navegar`).

Itens de menor gravidade, sem etiqueta mas ainda a confirmar:

| Onde | O quê |
|---|---|
| `site.ogImage` | imagem OG 1200x630 hospedada no domínio (a URL atual pode não existir) |
| `trust.stats` | confirmar os quatro números |
| `xray` e `aConta` | números do diagnóstico da clínica |
| rodapé | o CNPJ foi removido da página; se for obrigatório, reinserir |

### 3b. A marca

`public/brand/marca.svg` é uma **reconstrução por observação** do duplo "C", feita
a partir da imagem enviada no chat e da versão publicada no WordPress. Não é o
arquivo oficial. Para trocar, substitua o SVG mantendo o nome e um viewBox
quadrado: nada no código depende do traçado interno.

### 4. Métricas e mapa de calor

A instrumentação está pronta e **desligada**: sem os IDs abaixo, nenhum script de
terceiro é carregado, a página não pesa mais e nenhum cookie é instalado.

| Variável | Ferramenta | Para quê |
|---|---|---|
| `NEXT_PUBLIC_CLARITY_ID` | [Microsoft Clarity](https://clarity.microsoft.com) | mapa de calor, mapa de rolagem e **gravação das sessões**. Gratuito e sem limite de sessões |
| `NEXT_PUBLIC_GA4_ID` | Google Analytics 4 | contagem, funil e origem do tráfego. Formato `G-XXXXXXXXXX` |

Configure como **Variables** no GitHub (Settings → Secrets and variables →
Actions) para valerem no build de produção, ou em `.env.local` para testar na
máquina. Ver `.env.example`.

#### O funil que a página mede

```
1. page_view          chegou
2. secao_vista        viu cada seção (metade dela na tela, uma vez cada)
3. funil_explicacao   rolou até "O que acontece depois"
4. cta_click          clicou para abrir o WhatsApp
```

Mais `scroll_depth` em 25, 50, 75 e 100%. É a comparação entre os degraus que
mostra onde o anúncio perde gente: se muita gente chega e pouca dispara
`funil_explicacao`, o problema é o topo da página; se chegam lá e não clicam, o
problema é a oferta.

#### O degrau que nenhuma analytics enxerga

Depois do clique, a pessoa cai no WhatsApp **com a mensagem já escrita e ainda
precisa tocar em enviar**. Uma parte não toca. Essa perda é invisível para
qualquer ferramenta de site: só aparece comparando o total de `cta_click` com as
conversas que realmente chegaram no seu WhatsApp. Se a diferença for grande, o
caminho é encurtar a mensagem pré-preenchida, não mexer na página.

#### Cuidado com `id` de `<script>`

Elementos com `id` viram propriedade global. Um `<script id="clarity">` faz
`window.clarity` apontar para o elemento, o snippet do Clarity encontra algo ali
e **nunca instala a função** — a ferramenta fica quebrada em silêncio, e qualquer
chamada a ela estoura `TypeError`. Por isso os ids são `clarity-init` e
`ga4-init`, e `lib/track.ts` confere `typeof === 'function'` antes de chamar.

### 5. Tracking de anúncios

As tags de GTM/GA4/Ads/Meta continuam desligadas — os IDs eram placeholders no
original e ligar tracking sem ID válido só gera ruído. O disparo de conversão já
está pronto em [`lib/track.ts`](lib/track.ts) e conectado a todos os CTAs; basta
adicionar os scripts no `layout.tsx` e trocar os IDs.

## Notas de implementação

**Por que o CSS é global e não CSS Modules por componente.** Os blocos
`prefers-reduced-motion` e `@media (max-width:900px)` do original são
transversais — tocam `:root`, `.xray-wrap`, `.xray-stage`, `[data-reveal]` e
`.card` de uma vez. Fatiar isso por componente quebraria as cascatas. O
stylesheet foi mantido como sistema; só os componentes novos (`RaioX`,
`SplineScene`) usam Modules, onde não há cascata legada a preservar.

**Por que `@splinetool/runtime` direto, sem `@splinetool/react-spline`.** O
wrapper publica um campo `exports` só com a condição `import`; o compile de
servidor do Next resolve por `require` e falha em *"Package path . is not
exported"*. O wrapper também não fazia nada que o `SplineScene` já não faça.

**Blend: o hero usa, o radar não.** As duas cenas vêm sobre fundo escuro, mas o
tratamento certo é diferente em cada uma, e a razão é medida.

No hero, o fundo da cena é preto o bastante para `mix-blend-mode: screen`
funcionar. Detalhe do CSS: blend mistura com o backdrop do stacking context mais
próximo, e tanto `.hero` quanto `.section` já são stacking contexts, então
blendar a caixa não alcança o fundo da página. A caixa pinta o fundo, isola um
grupo de blend local, e o canvas mistura com esse fundo.

No radar isso não serve. O fundo da página publicada não é preto puro: medindo o
poster, a média fica perto de 10/255, um cinza escuro com vinheta. Como `screen`
sempre clareia, o resultado ficava mais claro que a seção e desenhava um
retângulo cinza em volta do scanner. Tentativas descartadas:

- `contrast(1.5)` para cima mata o retângulo, mas apaga junto os anéis e o cone
  da varredura, que também são cinzas escuros. Sobram só os pontos verdes.
- Máscara bem fechada resolve, mas corta o HUD do painel (Scanning, Target,
  Coordinates, New Scan).

O que ficou: **sem blend nenhum**, deixando o tom da própria cena contra o fundo
da seção, com uma máscara radial moderada para dissolver as bordas. A diferença
de tom é pequena o bastante para sumir, e o painel inteiro sobrevive.

Publicando com **BG Color: Hide**, o fundo chega transparente e a máscara vira
só um refinamento.

**Portões de carga.** Verificados empiricamente por `scripts/verify.mts`, que
observa a rede: desktop baixa o runtime, mobile (390px) e `prefers-reduced-motion`
não. Esconder o canvas não bastaria — o custo está no megabyte de JavaScript.

**Mobile não tem 3D nenhum.** Abaixo de 768px o portão já barrava o runtime, mas
sobravam os posters estáticos: a esfera do hero ocupava meia tela por trás do
painel e o radar virava uma miniatura ilegível cercada de espaço morto. Os dois
saem por CSS. De quebra isso resolveu um bug de layout: os `inset` negativos que
dão presença à esfera no desktop viravam largura demais numa coluna estreita e
esticavam o documento para 634px numa viewport de 390, cortando os botões do
hero. O `overflow-x: clip` no `html` fecha a porta para o problema voltar.

**Por que o radar não segue o mouse na seção inteira.** O embed é um iframe
cross-origin: o navegador não permite injetar eventos de ponteiro nele a partir
da página, e `overflow: hidden` recorta o hit-testing junto com a pintura, então
ampliar só o iframe não ampliaria a área sensível. O que dá para fazer em CSS é
a caixa da cena transbordar a célula do grid, e é o que ela faz: a área que
responde ao ponteiro tem 164% da célula, cobrindo ~22% da seção.

Para cobrir a seção inteira sem código novo, o caminho é no Spline: **redimensione
o frame da cena para um formato largo** (algo como 1600x900) com o radar
posicionado à esquerda dentro dele. Aí o iframe pode ocupar toda a seção, o radar
continua no tamanho e na posição certos, e o mouse passa a valer em toda a área.
Hoje o frame é 960x960 com "Frame Size: Contain", o que amarra o tamanho do radar
ao tamanho do iframe.

**A espinha dorsal foi removida.** O canvas fixo que desenhava a linha ondulada
na margem esquerda saiu junto com `.mesh` e `.field`: com a esfera assumindo o
papel de elemento vivo da página, a linha só competia por atenção. Se um dia
fizer falta, o código está no HTML original (`site-ia/index.html`, bloco
"ESPINHA DORSAL") e no commit anterior deste repositório.

**`suppressHydrationWarning` no `<html>`.** O script inline que marca o documento
com a classe `js` roda antes da hidratação, então o `className` do cliente diverge
do renderizado no servidor. É a divergência esperada — mesmo padrão dos scripts de
tema — e sem a supressão o React registra um erro de hidratação a cada carga.
