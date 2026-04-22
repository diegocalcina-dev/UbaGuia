import { NextRequest, NextResponse } from 'next/server'
import { RoteiroRequest, ItemRoteiro } from '@/lib/types'
import { rankPraias, getLotacaoHora, getRestaurantesProximos, getRegiaoCoords } from '@/lib/scoring'

function parseHora(horaStr: string): number {
  return parseInt(horaStr.split(':')[0], 10)
}

export async function POST(req: NextRequest) {
  const body: RoteiroRequest = await req.json()
  const { perfil, data, horaInicio, horaFim, regiao } = body

  await new Promise(r => setTimeout(r, 1200))

  const coords = getRegiaoCoords(regiao)
  const date = new Date(data + 'T12:00:00')
  const horaInicioNum = parseHora(horaInicio)
  const horaFimNum = parseHora(horaFim)
  const totalHoras = horaFimNum - horaInicioNum

  const allPraias = rankPraias(coords.lat, coords.lng, perfil, date)
  const praias = allPraias.filter(p => p.distanciaKm! <= perfil.distanciaMaxKm)

  const horaManha = horaInicioNum + 1
  const horaTarde = horaInicioNum + Math.round(totalHoras * 0.55)

  const manhaPraias = [...praias]
    .sort((a, b) => getLotacaoHora(a, date, horaManha) - getLotacaoHora(b, date, horaManha))
  const praiaManha = manhaPraias[0]

  const tardePraias = praias
    .filter(p => p.id !== praiaManha?.id)
    .sort((a, b) => getLotacaoHora(a, date, horaTarde) - getLotacaoHora(b, date, horaTarde))
  const praiaTarde = tardePraias[0]

  const restaurantes = praiaManha ? getRestaurantesProximos(praiaManha, perfil) : []
  const restaurante = restaurantes[0]

  const horaAlmoco = horaInicioNum + Math.round(totalHoras * 0.4)
  const horaRetorno = horaFimNum - 1

  const temChuva = Math.random() < 0.25
  const items: ItemRoteiro[] = []

  items.push({
    horario: horaInicio,
    tipo: 'saida',
    titulo: 'Saída do hotel',
    descricao: `Melhor horário para sair: menos trânsito e ${praiaManha ? `a ${praiaManha.nome} ainda está tranquila` : 'praias menos cheias'}.`,
  })

  if (praiaManha) {
    items.push({
      horario: `${String(horaManha).padStart(2, '0')}:30`,
      tipo: 'praia',
      titulo: praiaManha.nome,
      descricao: `Lotação estimada: ${praiaManha.lotacaoAtual ?? 40}%. ${praiaManha.descricao.slice(0, 80)}...`,
      praia: praiaManha,
      alternativa: manhaPraias[1]?.nome ?? undefined,
    })
  }

  if (restaurante) {
    items.push({
      horario: `${String(horaAlmoco).padStart(2, '0')}:00`,
      tipo: 'restaurante',
      titulo: restaurante.nome,
      descricao: `A ${restaurante.fila_estimada_almoco} min de espera no almoço. ${restaurante.tipo === 'frutos_do_mar' ? 'Especialidade em frutos do mar.' : 'Ambiente casual.'}`,
      restaurante,
    })
  }

  if (praiaTarde) {
    items.push({
      horario: `${String(horaTarde).padStart(2, '0')}:00`,
      tipo: 'praia',
      titulo: praiaTarde.nome,
      descricao: `À tarde, ${praiaTarde.nome} costuma ter menos movimento. ${praiaTarde.descricao.slice(0, 70)}...`,
      praia: praiaTarde,
    })
  }

  if (temChuva) {
    items.push({
      horario: `${String(horaTarde + 1).padStart(2, '0')}:00`,
      tipo: 'alerta',
      titulo: 'Alerta de chuva',
      descricao: 'Previsão de chuva acima de 50% no período da tarde. Tenha um plano B: museu, centro histórico ou compras na orla.',
      alerta: 'Probabilidade de chuva: 60%',
    })
  }

  items.push({
    horario: `${String(horaRetorno).padStart(2, '0')}:00`,
    tipo: 'retorno',
    titulo: 'Retorno ao hotel',
    descricao: `Saindo às ${horaRetorno}h você evita o pico do trânsito que costuma formar entre ${horaRetorno + 1}h e ${horaRetorno + 2}h.`,
  })

  return NextResponse.json({ itens: items, avisoClimatico: temChuva ? 'Chuva prevista no período da tarde.' : undefined })
}
