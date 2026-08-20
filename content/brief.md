# Brief — SAMEDE (proposta de site)

Fonte primária: https://samede.com.br/ (WebFetch em 2026-08-20).
Screenshots: Playwright, desktop 1440×900 e mobile 390×844, full page.
Tokens de marca: extraídos ao vivo via `page.evaluate` + `getComputedStyle` no DOM real (cores de texto/fundo, fontes, border-radius).

## Identidade

- Nome: SAMEDE
- Tagline (do logo): "Especializada em você"
- Natureza: policlínica (clínica médica multidisciplinar), Zona Sul de São Paulo
- Posicionamento no site: "Saúde completa para você e sua família"

## Contato (fonte: samede.com.br)

- Telefone/WhatsApp: (11) 5666-3070
- E-mail: contato@samede.com.br
- Endereço: Rua Transamazônica, 22 — Cidade Dutra, São Paulo/SP
- Instagram: @clinicasamede
- Facebook: qualisamede
- Horário: Seg–Sex 07h–18h, Sáb 08h–12h

## Serviços (fonte: samede.com.br)

**Especialidades médicas (12 exibidas, +20 mencionadas no total):** Cardiologia, Ortopedia, Ginecologia, Pediatria, Dermatologia, Endocrinologia, Clínica Geral, Urologia, Oftalmologia, Otorrinolaringologia, Psicologia, Nutrição.

**Exames:** Ultrassonografia, Exames Laboratoriais, Eletrocardiograma, Espirometria, Ecocardiograma, Teste Toxicológico, Sorologia COVID-19, Papanicolau, Raio-X.

**Procedimentos:** Pequenas Cirurgias, Curativos Especiais, Drenagem de Abscessos, Retirada de Verrugas, Infiltrações.

**Odontologia:** Ortodontia, Implantodontia, Odontopediatria, Endodontia, Clínica Geral Odontológica, Estética Dental.

**Convênios aceitos:** Funcesp, Metrus, Omint, Saúde Caixa, Amil, NotreDame, Iamspe, Mediservice, Cassi, CET, Economus. (Renderizados como lista/badges de texto na proposta — não são logos do site do prospect, são marcas de terceiros (operadoras), fora do escopo da exceção de logo permitida.)

## Diferenciais (fonte: samede.com.br, seção "Por que SAMEDE")

Atendimento humanizado; equipe multidisciplinar integrada; estrutura completa (tudo em um lugar); profissionais experientes.

## Depoimentos reais (fonte: samede.com.br — usados verbatim, com nome como publicado no site original)

> "Perdi meu convênio e estava sem atendimento. Na SAMEDE tenho acesso a um custo muito menor." — Paulo H. da Silva

> "Atendimento de qualidade, com preço acessível e muita comodidade. Eu recomendo!" — Clarice B. Rosa

Só esses dois. Nenhum depoimento foi inventado.

## Tokens de marca (extraídos do DOM ao vivo, convertidos OKLCH → hex)

- Texto principal: oklch(0.2 0.03 250) → `#0b1723`
- Azul de marca: oklch(0.48 0.16 258) → `#1659b5`
- Teal de destaque: oklch(0.72 0.11 190) → `#39bab4`
- Fundo teal claro: oklch(0.94 0.035 190) → `#d2f3f0`
- Texto secundário: oklch(0.48 0.02 250) → `#555f69`
- Fundo neutro claro: oklch(0.92 0.008 220) → `#dfe6e8`
- Fundo quase-branco: oklch(0.98 0.006 220) → `#f4f9fb`
- Fontes: Inter (predominante, corpo) + "Plus Jakarta Sans" (títulos/destaques)
- Border-radius predominante: 16–20px em cards; pill (~9999px) em botões

## Logo

Baixado de `https://samede.com.br/samede-logo.png` (1723×913, PNG). Única imagem do prospect usada na proposta, conforme regra do briefing.

## O que não veio do site e foi assumido

- Não há CNPJ nem razão social visíveis no conteúdo capturado — o JSON-LD da proposta usa apenas nome fantasia "SAMEDE", sem CNPJ.
- Não há fotos de médicos/pacientes reproduzíveis (regra do briefing proíbe usar as imagens do prospect, exceto o logo) — o hero e as seções usam recursos visuais próprios (tipografia, cor, um painel "diretório" original), sem fotografia.
- Números de "anos de atuação" e "pacientes atendidos" não estavam no site e NÃO foram inventados — a proposta usa apenas contagens verificáveis (quantidade de especialidades listadas, quantidade de convênios, horário de funcionamento).
