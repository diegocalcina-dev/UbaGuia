# UbatubaGuia

Web app (PWA mobile-first) que resolve os três maiores problemas do turista em Ubatuba: **trânsito caótico**, **praias lotadas sem aviso** e **falta de roteiro personalizado por perfil**.

---

## O Problema

Ubatuba recebeu mais de 1,2 milhão de turistas na temporada 2024/25 — recorde histórico. A grande maioria chega sem saber para onde ir, encontra praias lotadas sem aviso prévio e perde horas no trânsito. Nenhuma ferramenta local combina dados de lotação, trânsito em tempo real e curadoria de roteiros personalizada por perfil do visitante.

## A Solução

Dois produtos em um:

- **Consulta pontual (R$ 2):** "onde ir agora?" — lista praias livres próximas filtradas por perfil, com tempo de deslocamento real.
- **Roteiro completo do dia (R$ 10):** plano hora a hora com melhores horários para cada etapa, sugestão de restaurante e alternativas automáticas.

> *"Você tem 2 adultos, 1 criança de 3 anos e 1 cachorro — aqui estão as 3 praias mais próximas que estão livres agora, são pet-friendly e têm mar calmo."*

---

## Screenshots

| Home | Perfil | Consulta | Roteiro |
|------|--------|----------|---------|
| ![Home](docs/home.png) | ![Perfil](docs/perfil.png) | ![Consulta](docs/consulta.png) | ![Roteiro](docs/roteiro.png) |

---

## Stack

| Camada | Tecnologia |
|--------|-----------|
| Frontend | Next.js 14 (App Router) + TypeScript |
| Estilo | Tailwind CSS (mobile-first) |
| Ícones | Lucide React |
| Banco de dados | Firebase Firestore *(produção)* |
| Autenticação | Firebase Auth *(produção)* |
| Pagamentos | Stripe + Mercado Pago Pix *(produção)* |
| Hospedagem | Vercel |
| APIs | Google Maps Routes, OpenWeather, CETESB |

> Na versão atual (v1 demo), todas as APIs externas e Firebase são substituídos por **dados mock locais** para permitir testes sem configuração.

---

## Começando

### Pré-requisitos

- Node.js 18+
- npm 9+

### Instalação

```bash
# Clone o repositório
git clone https://github.com/diegocalcina-dev/UbaGuia.git
cd UbaGuia

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) no navegador — preferencialmente com DevTools em modo mobile (375px).

---

## Estrutura do Projeto

```
UbaGuia/
├── app/
│   ├── layout.tsx              # Root layout + banner "Modo Demonstração"
│   ├── page.tsx                # Home — dois CTAs principais
│   ├── perfil/
│   │   └── page.tsx            # Wizard 4 passos de onboarding
│   ├── consulta/
│   │   └── page.tsx            # Fluxo de consulta pontual com paywall
│   ├── roteiro/
│   │   └── page.tsx            # Fluxo de roteiro completo com paywall
│   └── api/
│       ├── consulta/route.ts   # POST /api/consulta → praias rankeadas
│       └── roteiro/route.ts    # POST /api/roteiro → itinerário do dia
├── components/
│   ├── Header.tsx              # Header fixo com back button
│   ├── LotacaoIndicator.tsx    # Badge visual de lotação (livre/moderado/cheio)
│   ├── PraiaCard.tsx           # Card de praia com modo blur (paywall)
│   ├── PagamentoModal.tsx      # Modal de pagamento (Pix + cartão)
│   └── RoteiroDayCard.tsx      # Item de timeline do roteiro
├── lib/
│   ├── types.ts                # TypeScript interfaces
│   ├── mock-data.ts            # 10 praias + 6 restaurantes de Ubatuba
│   ├── scoring.ts              # Algoritmo de ranking e scoring
│   └── profile.ts              # CRUD de perfil no localStorage
└── UbaGuia.md                  # Product Requirements Document (PRD)
```

---

## Fluxos Implementados

### 1. Onboarding — Perfil do Usuário

Wizard de 4 passos (< 60 segundos):

1. **Grupo** — quantos adultos e crianças
2. **Pets** — vai levar animal?
3. **Atividade** — praia tranquila, surf, trilha, snorkel ou tudo
4. **Detalhes** — distância máxima e necessidade de acessibilidade

O perfil é salvo em `localStorage` e recuperado automaticamente nas próximas visitas.

### 2. Consulta Pontual — "Onde ir agora?"

```
Localização (GPS ou região) → Loading → Resultados com paywall → Pagamento → Completo
```

- Usa geolocalização do browser (com fallback para seleção de região)
- Mostra preview: 1ª praia visível, demais bloqueadas
- Crédito gratuito diário disponível (1 por dia)
- Após pagamento: lista completa com distância, lotação e link de navegação

### 3. Roteiro Completo — "Planejar meu dia"

```
Formulário (data/hora/região) → Loading → Preview (2 itens) → Pagamento → Roteiro completo
```

- Roteiro hora a hora com: saída do hotel, praias, restaurante, retorno
- Alertas de chuva quando previsão > 50%
- Alternativas automáticas para cada destino caso esteja lotado
- Botão "Compartilhar via WhatsApp" com o roteiro em texto
- Até 3 regenerações gratuitas após o pagamento

---

## Algoritmo de Ranking

As praias são rankeadas por um score ponderado:

```
score_final = (100 - lotação_atual) × 0.4
            + compatibilidade_perfil  × 0.4
            + score_distância         × 0.2
```

**Lotação atual:** consultada nos dados históricos por dia da semana + hora atual.

**Compatibilidade de perfil:**

| Condição | Pontos |
|----------|--------|
| Perfil "crianças" e praia family-friendly | +25 |
| Perfil "pets" e praia pet-friendly | +20 |
| Atividade preferida compatível | +20 |
| Acessibilidade necessária e disponível | +25 |
| Incompatibilidade (ex: surf com crianças) | −20 a −30 |

**Filtros obrigatórios:** balneabilidade própria · distância ≤ máxima configurada.

---

## Dados Mock

A versão v1 inclui 10 praias de Ubatuba com dados reais:

| Praia | Perfis | Lotação Base |
|-------|--------|-------------|
| Praia do Lázaro | crianças, pets, snorkel | Moderada |
| Praia Grande | surf | Alta |
| Praia de Domingas Dias | trilha, pets, snorkel | Baixa |
| Praia de Maranduba | crianças, surf, acessibilidade | Moderada-alta |
| Praia do Félix | crianças, snorkel, pets, trilha | Baixa |
| Praia de Prumirim | trilha, pets | Muito baixa |
| Praia da Enseada | crianças, acessibilidade | Muito alta |
| Praia do Perequê-Açu | crianças, acessibilidade | Moderada |
| Praia das Toninhas | crianças, snorkel | Alta |
| Praia de Itamambuca | surf, trilha | Alta |

---

## Modelo de Negócio

| Produto | Preço |
|---------|-------|
| Crédito gratuito diário | R$ 0 (1 consulta/dia) |
| Consulta pontual | R$ 2 |
| Pacote 10 consultas | R$ 15 |
| Roteiro completo do dia | R$ 10 |
| Pacote 2 roteiros | R$ 15 |
| Licença pousada (B2B) | R$ 200–400/mês |

---

## Roadmap

### v1 (atual) — Demo local
- [x] Home com dois CTAs e resumo de perfil
- [x] Wizard de onboarding (4 passos)
- [x] Fluxo de consulta pontual com paywall
- [x] Fluxo de roteiro completo com paywall
- [x] Algoritmo de ranking com dados mock
- [x] Modal de pagamento simulado (Pix + cartão)
- [x] Share de roteiro via WhatsApp
- [x] PWA manifest

### v1.1 — Integração real
- [ ] Firebase Firestore (base de dados real)
- [ ] Google Maps Routes API (tempo de deslocamento real)
- [ ] OpenWeather API (previsão climática real)
- [ ] Stripe (pagamento com cartão)
- [ ] Mercado Pago (Pix)
- [ ] CETESB scraping (balneabilidade semanal)
- [ ] Painel de administração para atualizar praias

### v1.2 — Expansão
- [ ] Crowdsourcing de lotação (usuários reportam)
- [ ] Notificações push (chuva, lotação)
- [ ] Versão em inglês/espanhol
- [ ] Licença B2B para pousadas

---

## Configuração para Produção

Crie o arquivo `.env.local` na raiz com:

```env
# Google
GOOGLE_MAPS_API_KEY=

# OpenWeather
OPENWEATHER_API_KEY=

# Stripe
STRIPE_SECRET_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=

# Mercado Pago
MERCADOPAGO_ACCESS_TOKEN=

# Firebase
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

---

## Custos Estimados (Produção)

| Item | Custo/mês |
|------|-----------|
| APIs Google Maps + Places | R$ 80–300 |
| Vercel | R$ 0–80 |
| Firebase | R$ 0–50 |
| Mercado Pago + Stripe | ~2,5–3% das transações |
| **Total fixo** | **R$ 600–950** |

---

## Licença

Projeto privado — todos os direitos reservados.

---

*UbatubaGuia — MVP v1.0 — Abril 2026*
