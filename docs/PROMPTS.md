# Prompts — fotografias do site e identidade visual

> **Importante sobre as fotos:** os prompts abaixo servem como **referência visual** para orientar a sessão de fotos real (ou para mostrar a um fotógrafo o resultado desejado).
> Resultados, antes e depois, retrato da profissional e o espaço de atendimento **precisam ser fotos reais**. Imagens geradas por IA nesses lugares seriam propaganda enganosa, além de violarem as regras de publicidade da área de estética.
> Imagens de IA só fazem sentido como inspiração ou, no máximo, como textura/ambiência em locais que não representam um trabalho realizado.

---

## 1. Direção geral para todas as fotos

Use isto como "regra da casa" para qualquer foto do site e das redes:

- **Luz:** natural, suave e lateral (janela). Nada de flash direto nem ring light estourada.
- **Tons:** quentes e neutros: pele real, bege, off-white, marrom. Sem filtros rosados ou saturados.
- **Pele:** com textura. Sem retoque que apague poros ou deixe a pele "plastificada"; o trabalho precisa parecer real.
- **Enquadramento:** close e detalhe. As sobrancelhas são o assunto; o fundo é limpo, liso e claro (parede off-white, lençol bege, linho).
- **Consistência:** mesma luz e mesma distância para antes e depois (mesmo lugar, mesmo ângulo, cabelo preso do mesmo jeito).
- **Formato:** alta resolução, JPG. Proporções indicadas em cada item.

Sufixo de estilo para colar ao final de qualquer prompt de IA:

```
editorial beauty photography, natural window light from the side, warm neutral palette (off-white, warm beige, deep brown), real skin texture with visible pores, no heavy retouching, minimal clean background, shot on 85mm lens, shallow depth of field, soft shadows, muted tones, magazine quality, no text, no logo
```

---

## 2. Prompts por lugar do site

### Hero — retrato principal (`hero.image`, 4:5 vertical)
O primeiro impacto do site: um retrato em close, com olhar e sobrancelhas em destaque.
```
close-up editorial beauty portrait of a woman, framed from nose to forehead, eyes gently looking slightly off-camera, perfectly groomed natural-looking eyebrows as the focal point, calm and confident expression, bare minimal makeup, hair pulled back, soft natural window light from the left, warm off-white background, vertical 4:5 composition with empty space on the left side, editorial beauty photography, real skin texture, muted warm tones
```
**Para a sessão real:** cliente ou modelo com o design recém-feito, cabelo preso, fundo liso claro, luz de janela. Deixe espaço vazio à esquerda da foto, onde o título do site se sobrepõe.

### Hero — detalhe (`hero.detailImage`, 1:1)
```
extreme macro close-up of a single eyebrow, individual hairs visible and neatly brushed upward, natural shape, real skin texture, warm soft light, deep warm brown and beige tones, square composition, editorial beauty macro photography
```
**Real:** macro de uma sobrancelha finalizada, fios penteados com escovinha.

### Sobrancelhas — resultado (`brows.images.portrait`, 4:5 vertical)
```
editorial portrait of a woman in three-quarter view, eyebrows clearly defined and natural, harmonious with her face shape, serene expression, soft side light, deep brown backdrop, warm muted tones, real skin, vertical composition
```
**Real:** foto de cliente após o atendimento, com autorização. Fundo escuro ou neutro combina com essa seção.

### Sobrancelhas — processo (`brows.images.detail`, 4:3)
```
detail shot of a beauty professional's hands brushing a client's eyebrow with a small spoolie brush, client lying relaxed with eyes closed, only hands and upper face in frame, clean minimal setting, warm natural light, editorial beauty documentary photography
```
**Real:** as mãos da profissional trabalhando (escovinha, pinça ou linha de marcação), sem mostrar o rosto inteiro da cliente.

### Galeria — antes e depois (`gallery[]`, 3:4)
> Somente fotos reais. Sem prompt de IA.

**Como fotografar:**
- mesmo local, mesma luz e mesma distância, com a cliente olhando para frente;
- câmera na altura dos olhos e enquadramento da testa até a ponta do nariz;
- sem filtro e sem retoque nas sobrancelhas.

### Galeria — detalhes e processo (`gallery[]`, 4:5)
```
close-up of freshly shaped natural eyebrows, side angle, hairs brushed and defined, minimal makeup, soft window light, warm beige tones, editorial beauty detail photography
```
```
behind the scenes of an eyebrow design session, close-up of eyebrow mapping with a fine white pencil on the client's brow, professional's gloved hand holding the pencil, calm atmosphere, warm natural light, documentary editorial style
```

### Limpeza de pele (`services[0].image`, 4:5)
```
serene close-up of a woman's face during a facial skincare treatment, eyes closed, clean glowing natural skin, a professional's hands gently applying product with fingertips, white towel around hair, soft warm light, minimal beige tones, editorial wellness photography
```
**Real:** a cliente deitada, toalha branca no cabelo, as mãos da profissional aplicando produto.

### Micropigmentação (`services[1].image`, 4:5)
```
minimal still life of eyebrow micropigmentation tools neatly arranged on a beige linen surface, sterile packaged needles and small pigment cups in warm brown shades, clean and clinical yet warm, soft overhead natural light, editorial product photography, muted tones
```
**Real:** os materiais organizados (still) ou um detalhe do resultado cicatrizado, com autorização.

### Espaço de atendimento — "No meu espaço" (`experience.modes[0].image`, 7:5 horizontal)
```
cozy and organized home beauty room, a padded treatment bed with white and beige linens, a small wooden side table with neatly arranged tools, a plant and soft natural light through a sheer curtain, calm minimal residential atmosphere, not a clinic, warm neutral tones, editorial interior photography
```
**Real:** o espaço verdadeiro, arrumado, com luz do dia. Não precisa parecer clínica: aconchego e organização transmitem cuidado.

### Atendimento a domicílio — "Na sua casa" (`experience.modes[1].image`, 4:5)
```
elegant beauty professional's travel case open on a table, neatly organized eyebrow tools, brushes and small containers, beige and brown tones, soft daylight in a home setting, editorial still life photography
```
**Real:** a maleta ou kit que ela leva aos atendimentos, aberto e organizado.

### Retrato da profissional (`about.portrait`, 3:4)
```
natural editorial portrait of a female beauty professional in her 30s, warm genuine smile, simple neutral clothing (beige or off-white), hair neatly styled, soft window light, off-white background, approachable and confident, half-body vertical composition, muted warm tones, magazine portrait
```
**Real:** foto dela, com roupa neutra lisa (bege, off-white ou marrom), luz de janela e fundo claro. Vale uma sessão com fotógrafo: é a foto que gera confiança.

### Certificados (`credentials[].certificate`, 7:5)
**Real:** foto do certificado em superfície clara, de cima, com luz de janela e sem reflexo. Também serve uma digitalização.

---

## 3. Prompt para criar a identidade visual (redes sociais e afins)

Cole o texto abaixo em uma IA (Claude, ChatGPT) ou envie a um designer:

```
Atue como diretor(a) de arte e designer de marca especializado(a) em marcas premium de beleza.

Crie um manual de identidade visual completo e aplicável para a marca pessoal de CÁTIA PONTES, profissional autônoma especializada em DESIGN DE SOBRANCELHAS, com formação também em limpeza de pele e micropigmentação. Atende no espaço dela (em casa) e a domicílio. Público: mulheres que valorizam um atendimento individual, cuidadoso e um resultado natural.

POSICIONAMENTO
- Especialista, técnica e cuidadosa; resultado natural e personalizado para cada rosto.
- Tom de voz: acolhedor, elegante, direto, autoral. Primeira pessoa ("eu atendo", "seu rosto").
- Conceito central: "Cada olhar tem o seu próprio desenho."
- Proibido: clichês como "realçando sua beleza natural", "sua beleza merece o melhor"; emojis em excesso; promessas de resultado; antes e depois falsos ou editados.

ELEMENTOS JÁ DEFINIDOS (manter)
- Paleta: Off-white #F7F4EF · Linho #EFE8DF · Bege quente #E8DED2 · Argila #C9B8A6 · Marrom acinzentado #83766C · Marrom profundo #49382F · Preto suave #24211F. Sem rosa, sem dourado, sem degradês.
- Tipografia: Bodoni Moda (títulos, com uso expressivo do itálico) + Hanken Grotesk (textos e rótulos em caixa alta com espaçamento largo).
- Símbolo: uma sobrancelha desenhada fio a fio (início encorpado, arco suave, cauda que afina). Versão cheia para tamanhos pequenos.
- Estética: editorial de revista de moda, muito espaço negativo, composições assimétricas, fotografia como protagonista, numeração editorial (Nº 01, i., ii.), linhas finas como detalhe.

ENTREGUE
1. Variações de logotipo: horizontal (símbolo + nome), empilhada, monograma "CP" com o símbolo e uso mínimo. Diga quando usar cada uma e como funcionam sobre fundo claro e escuro.
2. Regras de uso: área de proteção, tamanhos mínimos e usos incorretos.
3. Instagram:
   - foto de perfil (monograma ou símbolo sobre o marrom profundo);
   - 5 capas de destaques (Sobrancelhas, Resultados, Estética, Atendimento, Agendar), só tipografia e símbolo, sem ícones genéricos;
   - grade do feed: um ritmo de 9 posts alternando foto de resultado, close de detalhe, post tipográfico (frase autoral) e bastidores;
   - 6 templates de post (1080×1350): antes e depois, frase autoral, explicação de serviço, carrossel educativo sobre o cuidado com as sobrancelhas, "como funciona o atendimento a domicílio" e chamada para agendamento;
   - 3 templates de stories (1080×1920): agenda aberta, caixa de perguntas e bastidores.
4. Diretrizes de fotografia: luz natural lateral, tons quentes, pele com textura e padrão fixo para antes e depois (mesma luz, ângulo e distância).
5. 20 frases/legendas no tom da marca, sem clichês.
6. Aplicações extras: cartão de visita, cartão de agendamento/retorno, etiqueta para a maleta de atendimento a domicílio, assinatura de WhatsApp Business e mensagem de boas-vindas.
7. Para cada peça, descreva o layout de forma objetiva (grid, posição de elementos, tamanhos de fonte, cores) para que possa ser reproduzido no Canva ou no Figma.

O resultado precisa parecer de uma marca premium independente, com identidade própria, e não um template de salão.
```
