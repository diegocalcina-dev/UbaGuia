import { Praia } from '@/lib/types'
import LotacaoIndicator from './LotacaoIndicator'
import { MapPin, Clock, Waves, Star } from 'lucide-react'

interface PraiaCardProps {
  praia: Praia
  blurred?: boolean
  rank?: number
}

const PERFIL_ICONS: Record<string, string> = {
  criancas: '👶',
  pets: '🐾',
  surf: '🏄',
  snorkel: '🤿',
  trilha: '🥾',
  acessibilidade: '♿',
}

const BALNEA_COLORS: Record<string, string> = {
  propria: 'text-emerald-600',
  monitorando: 'text-amber-600',
  impropria: 'text-red-600',
}

const BALNEA_LABELS: Record<string, string> = {
  propria: 'Água própria',
  monitorando: 'Monitorando',
  impropria: 'Imprópria',
}

export default function PraiaCard({ praia, blurred = false, rank }: PraiaCardProps) {
  return (
    <div className={`bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 ${blurred ? 'relative' : ''}`}>
      <div className="relative h-40 bg-slate-200 overflow-hidden">
        <img
          src={praia.foto}
          alt={praia.nome}
          className={`w-full h-full object-cover ${blurred ? 'blur-md scale-105' : ''}`}
        />
        {rank && !blurred && (
          <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm rounded-full px-2.5 py-1 flex items-center gap-1">
            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            <span className="text-xs font-bold text-slate-800">#{rank}</span>
          </div>
        )}
        {!blurred && (
          <div className="absolute top-3 right-3">
            <LotacaoIndicator score={praia.lotacaoAtual ?? 50} size="sm" />
          </div>
        )}
      </div>

      <div className={`p-4 ${blurred ? 'blur-sm select-none pointer-events-none' : ''}`}>
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-bold text-slate-800 text-base leading-tight">{praia.nome}</h3>
          {praia.scoreCompatibilidade !== undefined && (
            <span className="shrink-0 text-xs font-semibold text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full">
              {praia.scoreCompatibilidade}% compat.
            </span>
          )}
        </div>

        <p className="text-sm text-slate-500 mb-3 line-clamp-2">{praia.descricao}</p>

        <div className="flex flex-wrap gap-2 mb-3">
          {praia.perfis.map(p => (
            <span key={p} className="text-xs bg-slate-100 text-slate-600 rounded-full px-2 py-0.5">
              {PERFIL_ICONS[p]} {p.replace('_', ' ')}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4 text-sm text-slate-500 mb-3">
          {praia.distanciaKm !== undefined && (
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              {praia.distanciaKm} km
            </span>
          )}
          {praia.tempoMin !== undefined && (
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              ~{praia.tempoMin} min
            </span>
          )}
          <span className={`flex items-center gap-1 ${BALNEA_COLORS[praia.balneabilidade]}`}>
            <Waves className="w-3.5 h-3.5" />
            {BALNEA_LABELS[praia.balneabilidade]}
          </span>
        </div>

        <div className="flex gap-2 text-xs text-slate-400">
          {praia.estrutura.quiosque && <span>🏪 Quiosque</span>}
          {praia.estrutura.banheiro && <span>🚿 Banheiro</span>}
          {praia.estrutura.estacionamento && <span>🚗 Estac.</span>}
          {praia.estrutura.salva_vidas && <span>🛟 Salva-vidas</span>}
        </div>

        <a
          href={`https://www.google.com/maps/search/?api=1&query=${praia.coordenadas.lat},${praia.coordenadas.lng}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-sky-200 text-sky-700 text-sm font-medium hover:bg-sky-50 transition-colors"
        >
          <MapPin className="w-4 h-4" />
          Navegar até lá
        </a>
      </div>

      {blurred && (
        <div className="absolute inset-0 bg-white/40 backdrop-blur-[2px] flex items-center justify-center">
          <div className="bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-2 shadow-sm">
            <span className="text-lg">🔒</span>
            <span className="text-sm font-semibold text-slate-700">Bloqueado</span>
          </div>
        </div>
      )}
    </div>
  )
}
