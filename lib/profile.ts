import { Perfil } from './types'

const KEY = 'ubatubaguia_perfil'

export const PERFIL_PADRAO: Perfil = {
  adultos: 2,
  criancas: 0,
  criancas_pequenas: false,
  pets: false,
  atividade: 'todas',
  distanciaMaxKm: 20,
  acessibilidade: false,
}

export function savePerfil(perfil: Perfil): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(KEY, JSON.stringify(perfil))
}

export function loadPerfil(): Perfil | null {
  if (typeof window === 'undefined') return null
  const raw = localStorage.getItem(KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as Perfil
  } catch {
    return null
  }
}

export function clearPerfil(): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem(KEY)
}

export function hasPerfil(): boolean {
  return loadPerfil() !== null
}

export function getAtividadeLabel(atividade: Perfil['atividade']): string {
  const labels: Record<Perfil['atividade'], string> = {
    praia_tranquila: 'Praia tranquila',
    surf: 'Surf',
    trilha: 'Trilha',
    snorkel: 'Snorkel',
    todas: 'Tudo',
  }
  return labels[atividade]
}
