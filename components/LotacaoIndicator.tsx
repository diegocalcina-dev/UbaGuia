import { getLotacaoLabel } from '@/lib/scoring'

interface LotacaoIndicatorProps {
  score: number
  size?: 'sm' | 'md'
}

export default function LotacaoIndicator({ score, size = 'md' }: LotacaoIndicatorProps) {
  const { label, color, bg } = getLotacaoLabel(score)
  const dots = score <= 30 ? 1 : score <= 65 ? 2 : 3

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full font-medium ${
      size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-sm'
    } ${bg} ${color}`}>
      <span className="flex gap-0.5">
        {[1, 2, 3].map(i => (
          <span
            key={i}
            className={`rounded-full ${size === 'sm' ? 'w-1.5 h-1.5' : 'w-2 h-2'} ${
              i <= dots
                ? score <= 30 ? 'bg-emerald-500' : score <= 65 ? 'bg-amber-500' : 'bg-red-500'
                : 'bg-current opacity-20'
            }`}
          />
        ))}
      </span>
      {label}
    </span>
  )
}
