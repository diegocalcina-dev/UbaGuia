'use client'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { hasPerfil, loadPerfil, getAtividadeLabel } from '@/lib/profile'
import { MapPin, CalendarDays, Star, Users, Waves } from 'lucide-react'

export default function Home() {
  const router = useRouter()
  const [temPerfil, setTemPerfil] = useState(false)
  const [perfil, setPerfil] = useState<ReturnType<typeof loadPerfil>>(null)

  useEffect(() => {
    const p = loadPerfil()
    setTemPerfil(!!p)
    setPerfil(p)
  }, [])

  function irParaConsulta() {
    if (hasPerfil()) {
      router.push('/consulta')
    } else {
      router.push('/perfil?from=consulta')
    }
  }

  function irParaRoteiro() {
    if (hasPerfil()) {
      router.push('/roteiro')
    } else {
      router.push('/perfil?from=roteiro')
    }
  }

  return (
    <div className="flex flex-col min-h-[calc(100vh-28px)]">
      <div className="relative overflow-hidden bg-gradient-to-br from-sky-600 via-sky-500 to-cyan-400 px-6 pt-10 pb-12">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-8 right-0 w-48 h-48 rounded-full bg-white/30 -translate-y-1/2 translate-x-1/4" />
          <div className="absolute bottom-0 left-0 w-64 h-32 rounded-full bg-white/20 translate-y-1/2 -translate-x-1/4" />
        </div>

        <div className="relative">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">
              <Waves className="w-5 h-5 text-white" />
            </div>
            <span className="text-white font-bold text-lg tracking-tight">UbatubaGuia</span>
          </div>

          <h1 className="text-3xl font-black text-white leading-tight mb-3">
            Encontre a praia<br />perfeita para você<br />
            <span className="text-cyan-200">agora</span>
          </h1>

          <p className="text-sky-100 text-sm leading-relaxed mb-6">
            Filtros de perfil · Lotação em tempo real · Roteiro personalizado
          </p>

          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1.5">
            <Star className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
            <span className="text-white text-xs font-semibold">1 consulta grátis disponível hoje</span>
          </div>
        </div>
      </div>

      <div className="px-5 -mt-5 relative z-10 flex flex-col gap-3">
        <button
          onClick={irParaConsulta}
          className="w-full bg-sky-600 hover:bg-sky-700 active:scale-[0.98] text-white rounded-2xl px-5 py-4 flex items-center justify-between shadow-lg shadow-sky-200 transition-all"
        >
          <div className="text-left">
            <div className="font-bold text-lg">Onde ir agora?</div>
            <div className="text-sky-200 text-sm">Ver praias livres perto de você</div>
          </div>
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl">
            🏖️
          </div>
        </button>

        <button
          onClick={irParaRoteiro}
          className="w-full bg-white hover:bg-slate-50 active:scale-[0.98] border border-slate-200 rounded-2xl px-5 py-4 flex items-center justify-between shadow-sm transition-all"
        >
          <div className="text-left">
            <div className="font-bold text-slate-800 text-base">Planejar meu dia</div>
            <div className="text-slate-500 text-sm">Roteiro hora a hora personalizado</div>
          </div>
          <div className="w-12 h-12 bg-sky-50 rounded-xl flex items-center justify-center text-2xl">
            📅
          </div>
        </button>
      </div>

      {temPerfil && perfil && (
        <div className="mx-5 mt-4">
          <div className="bg-slate-50 rounded-2xl p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500 mb-0.5">Seu perfil salvo</p>
              <p className="text-sm font-semibold text-slate-700">
                {perfil.adultos} adulto{perfil.adultos > 1 ? 's' : ''}
                {perfil.criancas > 0 ? ` · ${perfil.criancas} criança${perfil.criancas > 1 ? 's' : ''}` : ''}
                {perfil.pets ? ' · 🐾 Pets' : ''}
              </p>
              <p className="text-xs text-slate-400">
                {getAtividadeLabel(perfil.atividade)} · Máx {perfil.distanciaMaxKm} km
              </p>
            </div>
            <button
              onClick={() => router.push('/perfil')}
              className="text-xs text-sky-600 font-semibold hover:underline"
            >
              Editar
            </button>
          </div>
        </div>
      )}

      <div className="px-5 mt-6">
        <h2 className="text-base font-bold text-slate-800 mb-4">Como funciona</h2>
        <div className="space-y-4">
          {[
            {
              icon: <Users className="w-5 h-5 text-sky-600" />,
              titulo: 'Informe seu perfil',
              desc: 'Crianças, pets, atividade preferida — leva menos de 1 minuto.',
            },
            {
              icon: <MapPin className="w-5 h-5 text-sky-600" />,
              titulo: 'Veja opções livres',
              desc: 'Praias rankeadas por lotação, distância e compatibilidade com seu grupo.',
            },
            {
              icon: <CalendarDays className="w-5 h-5 text-sky-600" />,
              titulo: 'Navegue sem stress',
              desc: 'Roteiro com horários, restaurante e alternativas automáticas.',
            },
          ].map((step, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="w-10 h-10 bg-sky-50 rounded-xl flex items-center justify-center shrink-0">
                {step.icon}
              </div>
              <div>
                <p className="font-semibold text-slate-800 text-sm">{step.titulo}</p>
                <p className="text-slate-500 text-sm leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="px-5 mt-6 mb-8">
        <div className="bg-gradient-to-r from-sky-50 to-cyan-50 border border-sky-100 rounded-2xl p-4">
          <div className="flex items-start gap-3">
            <div className="text-2xl">💡</div>
            <div>
              <p className="text-sm font-bold text-sky-800 mb-1">Preços simples</p>
              <div className="space-y-1 text-sm text-sky-700">
                <p>🎫 <span className="font-medium">1 consulta grátis</span> por dia</p>
                <p>🏖️ Consulta pontual — <span className="font-medium">R$ 2</span></p>
                <p>📅 Roteiro completo — <span className="font-medium">R$ 10</span></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
