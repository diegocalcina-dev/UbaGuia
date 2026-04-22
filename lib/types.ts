export interface Perfil {
  adultos: number
  criancas: number
  criancas_pequenas: boolean
  pets: boolean
  atividade: 'praia_tranquila' | 'surf' | 'trilha' | 'snorkel' | 'todas'
  distanciaMaxKm: number
  acessibilidade: boolean
}

export type PerfilAtividade = 'criancas' | 'pets' | 'surf' | 'snorkel' | 'trilha' | 'acessibilidade'

export interface LotacaoHistorica {
  [dia: string]: { [hora: string]: number }
}

export interface Praia {
  id: string
  nome: string
  coordenadas: { lat: number; lng: number }
  foto: string
  descricao: string
  perfis: PerfilAtividade[]
  estrutura: {
    quiosque: boolean
    banheiro: boolean
    estacionamento: boolean
    salva_vidas: boolean
  }
  lotacao_historica: LotacaoHistorica
  praias_proximas: string[]
  balneabilidade: 'propria' | 'impropria' | 'monitorando'
  restaurantes_proximos: string[]
  distanciaKm?: number
  tempoMin?: number
  scoreLotacao?: number
  scoreCompatibilidade?: number
  scoreFinal?: number
  lotacaoAtual?: number
}

export interface Restaurante {
  id: string
  nome: string
  coordenadas: { lat: number; lng: number }
  praia_ref: string
  tipo: 'frutos_do_mar' | 'casual' | 'lanche'
  fila_estimada_almoco: number
  horario: { abertura: string; fechamento: string }
  menu_kids: boolean
  pet_friendly: boolean
  faixa_preco: 1 | 2 | 3 | 4
}

export type ItemTipo = 'saida' | 'praia' | 'trilha' | 'restaurante' | 'retorno' | 'alerta'

export interface ItemRoteiro {
  horario: string
  tipo: ItemTipo
  titulo: string
  descricao: string
  alerta?: string
  alternativa?: string
  praia?: Praia
  restaurante?: Restaurante
}

export interface ConsultaRequest {
  lat: number
  lng: number
  perfil: Perfil
}

export interface ConsultaResponse {
  praias: Praia[]
}

export interface RoteiroRequest {
  perfil: Perfil
  data: string
  horaInicio: string
  horaFim: string
  regiao: string
}

export interface RoteiroResponse {
  itens: ItemRoteiro[]
  avisoClimatico?: string
}
