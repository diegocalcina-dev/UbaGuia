import { Perfil, Praia, Restaurante } from './types'
import { PRAIAS, RESTAURANTES, REGIOES } from './mock-data'

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLng = (lng2 - lng1) * Math.PI / 180
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLng / 2) ** 2
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

function getDayKey(date: Date): string {
  return ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'][date.getDay()]
}

export function getLotacaoAtual(praia: Praia, date: Date): number {
  const dia = getDayKey(date)
  const hora = date.getHours().toString()
  return praia.lotacao_historica[dia]?.[hora] ?? 50
}

export function getLotacaoHora(praia: Praia, date: Date, hora: number): number {
  const dia = getDayKey(date)
  return praia.lotacao_historica[dia]?.[hora.toString()] ?? 50
}

function getCompatibilidade(praia: Praia, perfil: Perfil): number {
  if (praia.balneabilidade === 'impropria') return 0

  let score = 50
  if (perfil.criancas > 0 && praia.perfis.includes('criancas')) score += 25
  if (perfil.criancas > 0 && !praia.perfis.includes('criancas') && praia.perfis.includes('surf')) score -= 20
  if (perfil.pets && praia.perfis.includes('pets')) score += 20
  if (perfil.pets && !praia.perfis.includes('pets')) score -= 10
  if (perfil.acessibilidade && praia.perfis.includes('acessibilidade')) score += 25
  if (perfil.acessibilidade && !praia.perfis.includes('acessibilidade')) score -= 30

  if (perfil.atividade !== 'todas') {
    const map: Record<string, string> = {
      praia_tranquila: 'criancas',
      surf: 'surf',
      trilha: 'trilha',
      snorkel: 'snorkel',
    }
    const targetPerfil = map[perfil.atividade]
    if (targetPerfil && praia.perfis.includes(targetPerfil as any)) score += 20
  }

  return Math.max(0, Math.min(100, score))
}

export function rankPraias(
  userLat: number,
  userLng: number,
  perfil: Perfil,
  date: Date = new Date()
): Praia[] {
  return PRAIAS
    .filter(p => p.balneabilidade !== 'impropria')
    .map(praia => {
      const dist = haversineKm(userLat, userLng, praia.coordenadas.lat, praia.coordenadas.lng)
      if (dist > perfil.distanciaMaxKm) return null
      const lotacao = getLotacaoAtual(praia, date)
      const compat = getCompatibilidade(praia, perfil)
      const lotacaoScore = 100 - lotacao
      const distScore = Math.max(0, 100 - (dist / perfil.distanciaMaxKm) * 100)
      const final = lotacaoScore * 0.4 + compat * 0.4 + distScore * 0.2
      return {
        ...praia,
        distanciaKm: Math.round(dist * 10) / 10,
        tempoMin: Math.round((dist / 30) * 60),
        scoreLotacao: lotacaoScore,
        scoreCompatibilidade: compat,
        scoreFinal: Math.round(final),
        lotacaoAtual: lotacao,
      }
    })
    .filter(Boolean)
    .sort((a, b) => (b!.scoreFinal! - a!.scoreFinal!)) as Praia[]
}

export function getRestaurantesProximos(praia: Praia, perfil: Perfil): Restaurante[] {
  return praia.restaurantes_proximos
    .map(id => RESTAURANTES.find(r => r.id === id))
    .filter(Boolean)
    .filter(r => {
      if (perfil.pets && !r!.pet_friendly) return false
      if (perfil.criancas > 0 && !r!.menu_kids) return false
      return true
    }) as Restaurante[]
}

export function getRegiaoCoords(regiao: string): { lat: number; lng: number } {
  return REGIOES[regiao] ?? REGIOES.centro
}

export function getLotacaoLabel(score: number): { label: string; color: string; bg: string } {
  if (score <= 30) return { label: 'Livre', color: 'text-emerald-700', bg: 'bg-emerald-100' }
  if (score <= 65) return { label: 'Moderado', color: 'text-amber-700', bg: 'bg-amber-100' }
  return { label: 'Cheio', color: 'text-red-700', bg: 'bg-red-100' }
}
