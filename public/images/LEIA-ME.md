# Fotografias

Coloque aqui as fotografias reais e informe o caminho em `src/config/site.ts`
(campo `src` de cada imagem, ex.: `"/images/hero.jpg"`).

Sugestões de arquivos (nomes livres):

| Onde aparece                  | Campo em site.ts                         | Proporção sugerida |
|-------------------------------|------------------------------------------|--------------------|
| Hero — retrato principal      | `hero.image`                             | 4:5 vertical       |
| Hero — detalhe                | `hero.detailImage`                       | 1:1                |
| Sobrancelhas — resultado      | `brows.images.portrait`                  | 4:5 vertical       |
| Sobrancelhas — processo       | `brows.images.detail`                    | 4:3                |
| Galeria (antes/depois, fotos) | `gallery[]`                              | 3:4 / 4:5          |
| Limpeza de pele               | `services[0].image`                      | 4:5                |
| Micropigmentação              | `services[1].image`                      | 4:5                |
| Retrato da profissional       | `about.portrait`                         | 3:4                |
| Certificados                  | `credentials[].certificate`              | 7:5                |

Use apenas fotos de trabalhos reais, com autorização das clientes.
JPG de até ~2500px no maior lado é suficiente: o Next.js gera versões otimizadas (AVIF/WebP) automaticamente.

## Situação atual

- `trabalhos/*.jpg`: **trabalhos reais**, recortados das colagens do Instagram sem a faixa da marca d'água (sem retoque).
- `catia-pontes.jpg`: retrato real da profissional.
- `hero-retrato.jpg`, `detalhe-sobrancelha.jpg` e `processo-escovinha.jpg`: **imagens ilustrativas geradas por IA**, usadas só como clima editorial (hero e abertura da seção de sobrancelhas), nunca como resultado. Substitua por fotos reais quando houver.
- A seção de atendimento (no meu espaço / na sua casa) é só tipográfica — não precisa de fotos.
- Ainda faltam: limpeza de pele, micropigmentação e certificados.
