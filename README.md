# Landing Page — Vox2you Franquia | Juiz de Fora

Landing page de alta conversão para venda da franquia Vox2you em Juiz de Fora-MG.
Gera HTML/CSS/JS **estático** pronto para upload em Hostgator/WordPress (não exige Node.js no servidor).

## Stack
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS + tokens da marca (`brand.teal #00B3B2`, `brand.orange #FFA800`)
- Framer Motion (animações)
- lucide-react (ícones)
- React Hook Form + máscara WhatsApp + captura UTMs
- shadcn-style Button/Input/Select + AnimatedGroup (ibelick) + FlowButton

## Desenvolvimento local

```bash
npm install
npm run dev
# abre em http://localhost:3000
```

## Build estático (para Hostgator)

```bash
npm run build
```

Isso gera a pasta **`/out/`** com todos os arquivos prontos para hospedagem.

### Upload no Hostgator (subpasta `/franquias`)

O projeto está configurado para rodar em **`https://seudominio.com.br/franquias/`**.

1. Conecte via FTP (FileZilla) ou cPanel → File Manager
2. Crie a pasta `public_html/franquias/`
3. Faça upload de **todo o conteúdo de `/out/`** dentro de `public_html/franquias/`
   - Não a pasta `/out/` em si — os arquivos dentro dela (`index.html`, `_next/`, `images/`, etc.)
4. Acesse `https://seudominio.com.br/franquias/`

### Mudar o basePath

Se quiser servir em outro caminho (ex: `/lp-jf` em vez de `/franquias`):
1. Edite `next.config.mjs` → constante `BASE_PATH`
2. `npm run build`
3. Upload de `/out/` para a nova pasta

Para servir na raiz do domínio, defina `BASE_PATH = ''`.

## Configurações editáveis

Centralizadas em `lib/constants.ts`:

```ts
WEBHOOK_URL       // webhook do Make
WHATSAPP_NUMBER   // 5519982679508
WHATSAPP_MESSAGE  // mensagem pré-preenchida do WhatsApp
GTM_ID            // GTM-T7LDHPKH
CIDADE            // Juiz de Fora
CTA_TEXT          // texto padrão de todos os CTAs
```

## Formulário — fluxo

1. Campos: nome, email, WhatsApp (com máscara `(XX) XXXXX-XXXX`), faixa de investimento (5 opções)
2. Captura automaticamente da URL: `utm_source, utm_medium, utm_term, utm_campaign, utm_content, fbclid, gclid`
3. Submit → POST JSON para `WEBHOOK_URL` do Make
4. Em sucesso → `dataLayer.push({ event: 'form_submit', form_name: 'franquia_juiz_de_fora' })` + abre modal
5. Modal → botão verde do WhatsApp com mensagem pré-preenchida

## GTM

Instalado em `app/layout.tsx`:
- `<Script>` no `<head>` com `strategy="afterInteractive"`
- `<noscript>` iframe logo após `<body>`
- ID: **GTM-T7LDHPKH**

## Estrutura de seções (page.tsx)

1. **Navbar** — fixa, glassmorphism on scroll
2. **Hero** — Otaviano + headline + faixa "FATURE R$1MI" + formulário
3. **PropostaValor** — vídeo YouTube + bloco teal
4. **Proposito** — 2 colunas (imagem + texto sobre transformação)
5. **Mercado** — 4 estatísticas com contador animado + bônus Juiz de Fora
6. **Modelos** — 3 cards (Studio / Smart / Standard) + urgência territorial
7. **Cases** — grid 2x3 break even + chamada JF
8. **Midia** — manchetes G1/Veja/UOL
9. **Processo** — 8 etapas com ícones lucide
10. **Oportunidades** — bg preto + 6 bullets laranja
11. **Depoimentos** — carrossel auto-play 5s (3 alunos)
12. **Footer** — logo + links

## Imagens

15 imagens em `/public/images/` (já renomeadas, originais em `../Imagens Landin page/`).

## Checklist final

- [x] GTM instalado (head + noscript body)
- [x] Captura de UTMs via hook + envio no payload
- [x] Webhook Make recebendo JSON
- [x] Modal pós-submit com botão WhatsApp
- [x] Todos os CTAs com "Quero me tornar um franqueado"
- [x] Animações Framer Motion + IntersectionObserver
- [x] Contadores numéricos
- [x] Carrossel auto-play com pause-on-hover
- [x] 100% responsivo (mobile-first)
- [x] SEO: title, description, OG image, locale pt_BR
- [x] Build estático funcionando (`output: 'export'`)
