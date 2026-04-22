# UbatubaGuia — Product Requirements Document

**Versão:** 1.0 — Abril 2026
**Status:** Draft — MVP
**Plataforma:** Web (PWA) mobile-first
**Stack:** Next.js + Node.js + Firebase

---

## Sumário

1. [Visão Geral do Produto](#1-visão-geral-do-produto)
2. [Usuários e Personas](#2-usuários-e-personas)
3. [Funcionalidades](#3-funcionalidades)
4. [Arquitetura Técnica](#4-arquitetura-técnica)
5. [Fluxos de Usuário](#5-fluxos-de-usuário)
6. [Modelo de Negócio](#6-modelo-de-negócio)
7. [Plano de Lançamento — MVP](#7-plano-de-lançamento--mvp)
8. [Riscos e Mitigações](#8-riscos-e-mitigações)
9. [Glossário](#9-glossário)

---

## 1. Visão Geral do Produto

### 1.1 Problema

Ubatuba recebeu mais de 1,2 milhão de turistas na temporada 2024/25, recorde histórico. A grande maioria chega sem saber para onde ir, encontra praias lotadas sem aviso prévio e perde horas no trânsito. Não existe nenhuma ferramenta local que combine dados de trânsito em tempo real, nível de lotação das praias e curadoria de roteiros personalizada por perfil do visitante.

| # | Problema |
|---|----------|
| **Problema 1** | Trânsito caótico: trajeto de 40 min pode levar 6 horas no pico |
| **Problema 2** | Praias lotadas sem aviso prévio — turistas vão para as mesmas praias ao mesmo tempo |
| **Problema 3** | Falta de roteiro personalizado por perfil (crianças, pets, acessibilidade, atividade) |
| **Oportunidade** | Nenhum app local resolve os três problemas de forma integrada |

### 1.2 Solução

UbatubaGuia é um web app (PWA mobile-first) que gera dois tipos de produto:

- **Consulta pontual (R$ 2):** "onde ir agora?" — lista praias e trilhas livres próximas filtradas por perfil, com tempo de deslocamento real.
- **Roteiro completo do dia (R$ 9–12):** plano hora a hora com melhores horários para cada etapa, sugestão de restaurante, aviso de chuva e alternativas automáticas caso o destino esteja lotado.

### 1.3 Posicionamento

> **O diferencial não é o trânsito** — o Waze já resolve isso. O diferencial são os filtros de perfil + curadoria local + roteiro inteligente. Um produto que diz: *"você tem 2 adultos, 1 criança de 3 anos e 1 cachorro — aqui estão as 3 praias mais próximas que estão livres agora, são pet-friendly e têm mar calmo."*

### 1.4 Métricas de Sucesso (MVP)

| Métrica | Descrição | Meta Temporada 1 | Meta Temporada 2 |
|---------|-----------|-----------------|-----------------|
| Consultas pagas | Total de consultas pontuais realizadas | 1.500/mês | 4.500/mês |
| Roteiros vendidos | Roteiros completos gerados e pagos | 150/mês | 500/mês |
| Receita mensal | Receita total do produto B2C | R$ 5.000/mês | R$ 18.000/mês |
| Taxa de retorno | Usuários que compram mais de uma vez | 25% | 40% |
| NPS | Net Promoter Score pós-uso | > 40 | > 55 |
| Parceiros B2B | Pousadas com licença ativa | 5 | 25 |

---

## 2. Usuários e Personas

### 2.1 Público-alvo

Turistas que visitam Ubatuba, com foco primário em:

- Famílias com crianças pequenas vindo de São Paulo (perfil predominante)
- Casais em feriado prolongado
- Grupos de amigos (20–35 anos)
- Turistas estrangeiros (20–30% do público no CIT local)

> **Dado-chave:** mais de 50% dos turistas visitam Ubatuba pela primeira vez. Eles não conhecem as praias, não sabem os horários e tomam decisões no momento — exatamente quando o app é mais útil.

### 2.2 Personas

#### Persona 1 — Família Paulistana

| Campo | Detalhe |
|-------|---------|
| **Nome** | Rodrigo e Ana, 35 anos |
| **Perfil** | Casal com 2 filhos (4 e 7 anos), classe média-alta, São Paulo |
| **Contexto** | Fim de semana prolongado em Ubatuba, hospedados em pousada no centro |
| **Dores** | Chegaram tarde por causa do trânsito, não conhecem as praias, têm medo de mar agitado para os filhos |
| **Objetivo** | Aproveitar os 2 dias ao máximo sem perder tempo em trânsito ou praias ruins para crianças |
| **Como paga** | Crédito/débito, aceita pagar por conveniência |

#### Persona 2 — Turista Individual / Casal

| Campo | Detalhe |
|-------|---------|
| **Nome** | Mariana, 28 anos |
| **Perfil** | Viaja sozinha ou com parceiro, já conhece Ubatuba mas quer descobrir praias novas |
| **Contexto** | Semana de férias, mais flexível de horários |
| **Dores** | Cansada das mesmas praias, quer lugares menos badalados e mais autênticos |
| **Objetivo** | Roteiro diferente do habitual com praias mais desertas e trilhas |
| **Como paga** | Pix ou crédito, sensível a preço — prefere a consulta avulsa |

#### Persona 3 — Pousada / Hotel (B2B)

| Campo | Detalhe |
|-------|---------|
| **Nome** | Pousada Beira Rio — proprietário |
| **Perfil** | Pousada de médio porte, 15 quartos, alto índice de repetição de hóspedes |
| **Dores** | Hóspedes pedem recomendações constantemente — consome tempo da recepção |
| **Objetivo** | Oferecer roteiro personalizado no check-in como diferencial de serviço |
| **Como paga** | Licença mensal fixa, quer simplicidade de uso |

---

## 3. Funcionalidades

### 3.1 MVP — Escopo do Lançamento

> ⚠️ **Regra do MVP:** apenas o que é necessário para validar que as pessoas pagam. Tudo que for "legal ter" entra na v1.1 ou posterior.

#### F01 — Onboarding e Perfil do Usuário

- Coleta de perfil sem obrigatoriedade de cadastro (cookie de sessão)
- Campos: número de adultos, número e idade de crianças, animais (sim/não), atividade preferida (praia tranquila / surf / trilha / snorkel / todas), distância máxima aceita, necessidade de acessibilidade
- Perfil salvo localmente e recuperado em próximas visitas
- Edição de perfil a qualquer momento sem perda do histórico de compras

#### F02 — Consulta Pontual (Produto R$ 2)

- Botão principal na home: **"Onde ir agora?"**
- Usa localização atual do usuário (GPS com fallback manual)
- Resultado: lista de 3–5 destinos próximos rankeados por score (lotação estimada + compatibilidade com perfil + tempo de deslocamento)
- Cada resultado mostra: nome da praia, distância, tempo de deslocamento atual, nível de lotação estimado (ícone: livre / moderado / cheio), compatibilidade com perfil, link de navegação
- Alternativa rápida: "ver mais opções" exibe até 10 resultados
- Pagamento via Pix (QR code) ou cartão de crédito — liberação imediata após confirmação

#### F03 — Roteiro Completo do Dia (Produto R$ 9–12)

- **Entrada:** perfil do usuário + data + hora de início + hora de encerramento desejada
- **Saída:** plano hora a hora com:
  - Horário ideal de saída do hotel (com justificativa de trânsito)
  - 1 ou 2 praias/trilhas pela manhã com horário de chegada recomendado
  - Sugestão de restaurante para almoço (com horário, distância e aviso de pico)
  - 1 ou 2 opções de tarde com nível de lotação estimado
  - Aviso de chuva se previsão for acima de 50% no período
  - Horário ideal de retorno ao hotel (com alternativa de jantar fora para evitar pico)
  - Alternativa automática para cada etapa caso o destino esteja lotado
- Roteiro exportável como PDF simples (share via WhatsApp)
- Opção de regenerar o roteiro com diferentes preferências sem custo adicional (até 3 tentativas)

#### F04 — Base de Dados de Praias

- Cadastro inicial de 40 praias com atributos curados manualmente:
  - Coordenadas, foto principal, descrição curta
  - Perfis compatíveis: crianças, pets, surf, snorkel, trilha, acessibilidade
  - Nível de estrutura: quiosque, banheiro, estacionamento, salva-vidas
  - Padrão de lotação por dia da semana e horário (dados históricos)
  - Praias próximas encadeáveis (para roteiros multi-praia)
  - Balneabilidade (integração CETESB semanal)
- Painel de administração simples para atualizar atributos sem deploy

#### F05 — Pagamento e Créditos

- Modelo freemium: 1 consulta gratuita por dia por dispositivo
- Pix: geração de QR code via API (Mercado Pago ou PagSeguro)
- Cartão de crédito: Stripe checkout
- Pacotes de crédito: R$ 15 = 10 consultas ou 2 roteiros completos
- Histórico de compras acessível por e-mail (sem obrigatoriedade de cadastro prévio)

#### F06 — Dados em Tempo Real

| Fonte | Uso |
|-------|-----|
| Google Maps Routes API | Tempo de deslocamento atual e histórico por horário |
| OpenWeather API | Previsão de 5 dias, atualização a cada hora |
| Lotação (MVP) | Estimativa por horário histórico + dia da semana. v1.1: crowdsourcing |
| CETESB | Scraping semanal automatizado de balneabilidade |
| Google Places API | Dados de movimento histórico por horário (popular times) |

### 3.2 Fora do Escopo do MVP

> 🚫 Estas funcionalidades são válidas mas entram apenas após validação do modelo de negócio. Não desenvolver antes de ter receita real.

- App nativo iOS/Android (o PWA é suficiente para validar)
- Lotação em tempo real via sensores ou câmeras
- Integração com booking de restaurantes
- Chat de suporte ao vivo
- Programa de pontos ou fidelidade
- Expansão para outras cidades (Caraguatatuba, Ilhabela) — apenas após ROI positivo em Ubatuba
- Versão em inglês/espanhol — avaliar na Temporada 2 dado o público estrangeiro crescente

---

## 4. Arquitetura Técnica

### 4.1 Stack Recomendada

| Camada | Tecnologia | Justificativa | Custo mensal |
|--------|-----------|---------------|-------------|
| Frontend | Next.js 14 (App Router) | PWA nativo, SSR para SEO, deploy simples | — |
| Backend | Node.js + Express ou Next.js API Routes | Mesmo ecossistema, curva zero | — |
| Banco de dados | Firebase Firestore | Sem servidor, escala automática, SDK simples | Grátis até 50k leituras/dia |
| Autenticação | Firebase Auth (Google + anônimo) | Sem cadastro obrigatório, social login fácil | Incluso |
| Pagamento | Stripe + Mercado Pago (Pix) | Stripe para cartão, MP para Pix — ambos com SDK maduro | ~2% por transação |
| Hospedagem | Vercel | Deploy automático por push, grátis para MVP | R$ 0–80/mês |
| CDN / imagens | Cloudflare Images | Cache automático, otimização de fotos das praias | ~R$ 25/mês |

### 4.2 APIs Externas

| API | Uso no produto | Plano necessário | Custo estimado/mês |
|-----|---------------|-----------------|-------------------|
| Google Maps Routes | Tempo de deslocamento atual e histórico | Pay-as-you-go | R$ 50–200 (temporada) |
| Google Places | Dados de praias, popular times, fotos | Pay-as-you-go | R$ 30–100 |
| OpenWeather | Previsão de chuva e temperatura | Free (1k calls/dia) | R$ 0 |
| Open-Meteo | Histórico climático por mês/região | Open source, gratuito | R$ 0 |
| CETESB | Balneabilidade das praias | Scraping HTML público | R$ 0 |
| Mercado Pago | Geração de QR code Pix | Standard | 2,99% + R$ 0,40/transação |
| Stripe | Pagamento com cartão | Standard | 2,9% + R$ 0,30/transação |

### 4.3 Modelo de Dados Principal

#### Coleção: `praias`

```ts
{
  id: string                  // slug único (ex: "praia-do-lazaro")
  nome: string
  coordenadas: GeoPoint       // { lat, lng }
  foto_principal: string      // URL Cloudflare
  descricao: string           // máx 200 chars
  perfis: string[]            // ["criancas", "pets", "surf", "snorkel", "trilha", "acessibilidade"]
  estrutura: {
    quiosque: boolean
    banheiro: boolean
    estacionamento: boolean
    salva_vidas: boolean
  }
  lotacao_historica: {        // score 0–100 por dia_semana x horario
    [dia: string]: {
      [hora: string]: number
    }
  }
  praias_proximas: string[]   // IDs de praias encadeáveis
  balneabilidade: "propria" | "impropria" | "monitorando"
  balneabilidade_updated: Timestamp
  restaurantes_proximos: string[]
  ativo: boolean
}
```

#### Coleção: `restaurantes`

```ts
{
  id: string
  nome: string
  coordenadas: GeoPoint
  praia_ref: string           // ID da praia mais próxima
  tipo: "frutos_do_mar" | "casual" | "lanche"
  fila_estimada_almoco: number // minutos de espera típicos no pico
  horario: { abertura: string, fechamento: string }
  menu_kids: boolean
  pet_friendly: boolean
  faixa_preco: 1 | 2 | 3 | 4
}
```

#### Coleção: `consultas`

```ts
{
  id: string
  session_id: string          // ID anônimo do dispositivo
  tipo: "pontual" | "roteiro"
  perfil: object              // snapshot do perfil no momento da compra
  resultado: object           // destinos retornados ou roteiro gerado
  pago: boolean
  valor: number
  created_at: Timestamp
}
```

---

## 5. Fluxos de Usuário

### 5.1 Fluxo Principal — Consulta Pontual

1. Usuário acessa **ubatubaguia.com.br** no celular
2. Home exibe botão principal **"Onde ir agora?"** e botão secundário **"Planejar meu dia"**
3. Clica em "Onde ir agora?" → app verifica se perfil está salvo
4. Se não tem perfil: tela de 4 perguntas rápidas (menos de 60 segundos)
5. App solicita acesso à localização (ou input manual do bairro)
6. Exibe preview: "3 opções encontradas" — com destinos borrados/placeholder
7. **"Ver resultados completos — R$ 2 ou 1 crédito gratuito de hoje"**
8. Usuário escolhe pagar (Pix ou cartão) ou usa crédito gratuito
9. Resultados desbloqueados — lista com mapa, scores e botão de navegação
10. Ao final: *"Quer planejar o dia inteiro? Gere um roteiro completo — R$ 10"*

### 5.2 Fluxo Principal — Roteiro Completo

1. Usuário clica em **"Planejar meu dia"** na home
2. Confirma ou edita perfil salvo
3. Informa: data, hora de início, hora de encerramento, região de hospedagem
4. Preview do roteiro é gerado: primeiros dois itens visíveis, restante bloqueado
5. **"Ver roteiro completo — R$ 10"**
6. Pagamento → roteiro completo desbloqueado
7. Opção de regenerar (até 3x sem custo adicional) ou ajustar preferências
8. Botão **"Compartilhar via WhatsApp"** exporta versão simplificada em texto

### 5.3 Princípios de UX

- **Mobile-first:** toda interface projetada para tela de 375px, sem scroll horizontal
- **Zero fricção no início:** nenhum cadastro obrigatório antes da primeira compra
- **Velocidade:** resultado da consulta em menos de 3 segundos
- **Linguagem simples:** sem jargões técnicos, texto coloquial e direto
- **Confiança antes do pagamento:** mostrar preview parcial para o usuário entender o que vai receber
- **Transparência:** sempre explicar por que um lugar foi recomendado ("lotação baixa agora", "mar calmo para crianças")

---

## 6. Modelo de Negócio

### 6.1 Estrutura de Preços

| Produto | Preço | Público |
|---------|-------|---------|
| Crédito gratuito diário | R$ 0 | Todos — 1 consulta pontual grátis por dia |
| Consulta pontual | R$ 2 | Turista com decisão impulsiva |
| Pacote 10 consultas | R$ 15 | Turista que vai ficar vários dias |
| Roteiro completo do dia | R$ 10 | Família / grupo que quer planejar |
| Pacote 2 roteiros | R$ 15 | Casal em feriado de 2 dias |
| Licença pousada (B2B) | R$ 200–400/mês | Estabelecimento que oferece ao hóspede no check-in |

### 6.2 Projeção Financeira

| Cenário | Consultas/mês | Roteiros/mês | Receita/mês |
|---------|--------------|-------------|------------|
| Conservador | 800 | 150 | R$ 3.100 |
| Moderado (meta) | 2.500 | 500 | R$ 10.000 |
| Otimista | 6.000 | 1.200 | R$ 24.000 |
| B2B 10 pousadas | — | — | + R$ 2.500–4.000/mês |

> ⚠️ **Sazonalidade:** receita concentrada outubro–março. Estratégia para meses de baixa: licenças B2B anuais com desconto + versão para moradores locais (praias e trilhas menos conhecidas da região).

### 6.3 Custos Operacionais Estimados

| Item | Custo mensal |
|------|-------------|
| APIs Google Maps + Places | R$ 80–300 (sazonalidade) |
| Vercel / hospedagem | R$ 0–80 |
| Cloudflare Images | R$ 25 |
| Firebase | R$ 0–50 |
| Mercado Pago + Stripe | ~2,5–3% das transações |
| Anúncios pagos (Meta/Google) | R$ 500–1.500/mês na temporada |
| **Total fixo estimado** | **R$ 600–950/mês** fora das taxas de transação |

---

## 7. Plano de Lançamento — MVP

### 7.1 Fases de Desenvolvimento

| Fase | Período | Entregáveis | Critério de saída |
|------|---------|-------------|------------------|
| **Fase 0 — Base de dados** | Semanas 1–2 | Script de coleta via Google Places API + curadoria manual das 40 praias + categorização de atributos | Planilha validada com 40 praias, todos os atributos preenchidos |
| **Fase 1 — MVP consulta** | Semanas 3–5 | Web app com fluxo de perfil + consulta pontual + pagamento funcionando em produção | 10 pagamentos reais processados em fim de semana de teste |
| **Fase 2 — Roteiro** | Semanas 6–8 | Funcionalidade de roteiro completo + lógica de horários + integração clima | 50 roteiros gerados e avaliados com nota > 4/5 |
| **Fase 3 — Lançamento** | Semana 9+ | Anúncios pagos no Meta, Google Ads local, parcerias com primeiras pousadas | R$ 3.000 de receita no primeiro mês completo de temporada |

### 7.2 Estratégia de Aquisição

#### Anúncios pagos (canal principal)

- Meta Ads: geotargeting para pessoas em Ubatuba ou viajando para lá nos próximos 7 dias
- Objetivo de campanha: conversão (não tráfego) — otimizar para primeira compra
- Criativo principal: vídeo curto mostrando o problema (trânsito) e a solução em 15s
- Orçamento inicial: R$ 30/dia, escalar se CAC < R$ 15
- Google Ads: palavras "o que fazer em Ubatuba", "praias de Ubatuba para família", "praia tranquila Ubatuba"

#### Canal orgânico / gratuito

- **SEO:** páginas de destino por praia (ex: `ubatubaguia.com.br/praia/lazaro`) — indexável e compartilhável
- **Parcerias com pousadas:** oferecer licença gratuita no primeiro mês em troca de QR code no balcão
- **WhatsApp grupos de turistas:** presença natural, sem spam

---

## 8. Riscos e Mitigações

| Risco | Probabilidade | Impacto | Mitigação |
|-------|--------------|---------|-----------|
| Sazonalidade severa — receita zero em abril–setembro | Alta | Alto | Linha B2B com licenças anuais; produto para moradores locais (trilhas, cachoeiras fora da temporada) |
| Custo de API Google acima do previsto em pico de temporada | Média | Médio | Cache agressivo de resultados (TTL 15 min); monitorar quota diária com alertas |
| Dados de lotação imprecisos no início | Alta | Médio | Comunicar claramente que são estimativas históricas; coletar feedback pós-visita para melhorar o modelo |
| Baixa conversão no pagamento de R$ 2 | Média | Alto | Freemium real (1 grátis/dia) reduz barreira; teste A/B de preço (R$ 2 vs R$ 3) |
| Concorrência de grande plataforma (Google, Airbnb) | Baixa | Alto | Curadoria local e filtros de perfil são difíceis de replicar em escala; barreira = conhecimento hiperlocal |
| Regulamentação ou restrição da prefeitura | Baixa | Médio | Contato proativo com Secretaria de Turismo; posicionar como parceiro, não competidor |

---

## 9. Glossário

| Termo | Definição |
|-------|-----------|
| **PWA** | Progressive Web App — site com comportamento de app (instalável, offline básico, notificações) |
| **Score de lotação** | Índice de 0–100 calculado por histórico de popular times + dia + horário + clima |
| **Perfil do usuário** | Conjunto de preferências coletadas no onboarding: composição do grupo, atividades, restrições |
| **Roteiro** | Plano hora a hora gerado para um dia específico, personalizado pelo perfil e pela data |
| **Crédito** | Unidade de consumo: 1 crédito = 1 consulta pontual; 5 créditos = 1 roteiro completo |
| **B2B** | Modelo de licença para pousadas e hotéis que oferecem o produto aos hóspedes |
| **Balneabilidade** | Qualidade da água para banho, medida semanalmente pela CETESB |
| **Curadoria local** | Atributos das praias definidos manualmente por quem conhece a cidade — diferencial competitivo central |

---

*UbatubaGuia — PRD v1.0 — Abril 2026*
