import { ItemRoteiro } from '@/lib/types'
import { MapPin } from 'lucide-react'

interface RoteiroDayCardProps {
  item: ItemRoteiro
  isLast?: boolean
}

const TIPO_CONFIG = {
  saida: { emoji: '🏨', bg: 'bg-sky-50', border: 'border-sky-200', text: 'text-sky-800', dot: 'bg-sky-500' },
  praia: { emoji: '🏖️', bg: 'bg-cyan-50', border: 'border-cyan-200', text: 'text-cyan-800', dot: 'bg-cyan-500' },
  trilha: { emoji: '🥾', bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-800', dot: 'bg-green-500' },
  restaurante: { emoji: '🍽️', bg: 'bg-orange-50', border: 'border-orange-200', text: 'text-orange-800', dot: 'bg-orange-500' },
  retorno: { emoji: '🏠', bg: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-800', dot: 'bg-purple-500' },
  alerta: { emoji: '⚠️', bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-800', dot: 'bg-amber-500' },
}

export default function RoteiroDayCard({ item, isLast = false }: RoteiroDayCardProps) {
  const config = TIPO_CONFIG[item.tipo]

  return (
    <div className="flex gap-3">
      <div className="flex flex-col items-center">
        <div className={`w-9 h-9 rounded-full flex items-center justify-center text-lg shrink-0 ${config.bg} border ${config.border}`}>
          {config.emoji}
        </div>
        {!isLast && <div className="w-0.5 flex-1 mt-1 bg-slate-200 min-h-4" />}
      </div>

      <div className={`flex-1 pb-4`}>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-bold text-slate-400">{item.horario}</span>
        </div>

        <div className={`rounded-2xl border p-3.5 ${config.bg} ${config.border}`}>
          <h4 className={`font-bold text-sm mb-1 ${config.text}`}>{item.titulo}</h4>
          <p className="text-sm text-slate-600 leading-relaxed">{item.descricao}</p>

          {item.alerta && (
            <p className="mt-2 text-xs text-amber-700 font-medium">{item.alerta}</p>
          )}

          {item.alternativa && (
            <p className="mt-2 text-xs text-slate-500">
              Alternativa se lotado: <span className="font-medium">{item.alternativa}</span>
            </p>
          )}

          {item.praia && (
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${item.praia.coordenadas.lat},${item.praia.coordenadas.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-sky-700 hover:underline"
            >
              <MapPin className="w-3 h-3" />
              Ver no mapa
            </a>
          )}

          {item.restaurante && (
            <div className="mt-2 flex items-center gap-3 text-xs text-slate-500">
              <span>🕐 Abre {item.restaurante.horario.abertura}</span>
              {item.restaurante.menu_kids && <span>👶 Menu kids</span>}
              {item.restaurante.pet_friendly && <span>🐾 Pet-friendly</span>}
              <span>{'R$'.repeat(item.restaurante.faixa_preco)}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
