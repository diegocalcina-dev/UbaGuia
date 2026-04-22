'use client'
import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { loadPerfil } from '@/lib/profile'
import { Praia } from '@/lib/types'
import { REGIOES } from '@/lib/mock-data'
import PraiaCard from '@/components/PraiaCard'
import PagamentoModal from '@/components/PagamentoModal'
import Header from '@/components/Header'
import { MapPin, Loader2, Navigation, ChevronRight } from 'lucide-react'

type Fase = 'localizacao' | 'carregando' | 'resultado' | 'pago'

const LOADING_MSGS = [
  'Verificando lotação das praias...',
  'Calculando tempo de deslocamento...',
  'Filtrando por perfil...',
  'Rankeando as melhores opções...',
]

export default function ConsultaPage() {
  const router = useRouter()
  const [fase, setFase] = useState<Fase>('localizacao')
  const [praias, setPraias] = useState<Praia[]>([])
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null)
  const [regiaoSelecionada, setRegiaoSelecionada] = useState<string>('centro')
  const [usandoGPS, setUsandoGPS] = useState(false)
  const [showPayModal, setShowPayModal] = useState(false)
  const [loadingMsg, setLoadingMsg] = useState(0)
  const [credGratis, setCredGratis] = useState(true)

  useEffect(() => {
    if (!loadPerfil()) {
      router.push('/perfil?from=consulta')
    }
  }, [router])

  useEffect(() => {
    if (fase !== 'carregando') return
    const interval = setInterval(() => {
      setLoadingMsg(m => (m + 1) % LOADING_MSGS.length)
    }, 700)
    return () => clearInterval(interval)
  }, [fase])

  const buscarPraias = useCallback(async (lat: number, lng: number) => {
    setFase('carregando')
    const perfil = loadPerfil()
    if (!perfil) return

    const res = await fetch('/api/consulta', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lat, lng, perfil }),
    })
    const data = await res.json()
    setPraias(data.praias)
    setFase('resultado')
  }, [])

  function usarGPS() {
    setUsandoGPS(true)
    if (!navigator.geolocation) {
      const r = REGIOES[regiaoSelecionada]
      setCoords(r)
      buscarPraias(r.lat, r.lng)
      return
    }
    navigator.geolocation.getCurrentPosition(
      pos => {
        const c = { lat: pos.coords.latitude, lng: pos.coords.longitude }
        setCoords(c)
        buscarPraias(c.lat, c.lng)
      },
      () => {
        const r = REGIOES[regiaoSelecionada]
        setCoords(r)
        buscarPraias(r.lat, r.lng)
      },
      { timeout: 5000 }
    )
  }

  function usarRegiao() {
    const r = REGIOES[regiaoSelecionada]
    setCoords(r)
    buscarPraias(r.lat, r.lng)
  }

  function usarCreditoGratis() {
    setCredGratis(false)
    setFase('pago')
  }

  const perfil = loadPerfil()

  return (
    <>
      <Header title="Onde ir agora?" showBack />

      <div className="pt-14 pb-8">
        {fase === 'localizacao' && (
          <div className="px-5 pt-6">
            <div className="mb-8">
              <h2 className="text-2xl font-black text-slate-800 mb-2">Onde você está?</h2>
              <p className="text-slate-500 text-sm">Usamos sua localização para encontrar as praias mais próximas e calcular o tempo de deslocamento.</p>
            </div>

            <button
              onClick={usarGPS}
              disabled={usandoGPS}
              className="w-full flex items-center gap-4 bg-sky-600 hover:bg-sky-700 text-white rounded-2xl px-5 py-4 mb-4 transition-colors disabled:opacity-70"
            >
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <Navigation className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="font-bold">Usar minha localização</p>
                <p className="text-sky-200 text-sm">Mais preciso — usa o GPS do celular</p>
              </div>
            </button>

            <div className="relative my-5">
              <div className="absolute inset-y-0 left-0 right-0 flex items-center">
                <div className="w-full border-t border-slate-200" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white px-3 text-sm text-slate-400">ou escolha a região</span>
              </div>
            </div>

            <div className="mb-5">
              <select
                value={regiaoSelecionada}
                onChange={e => setRegiaoSelecionada(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-700 font-medium appearance-none"
              >
                {Object.entries(REGIOES).map(([key, r]) => (
                  <option key={key} value={key}>{r.label}</option>
                ))}
              </select>
            </div>

            <button
              onClick={usarRegiao}
              className="w-full flex items-center justify-center gap-2 border-2 border-sky-500 text-sky-600 font-bold rounded-2xl py-4 hover:bg-sky-50 transition-colors"
            >
              <MapPin className="w-5 h-5" />
              Buscar praias
              <ChevronRight className="w-5 h-5" />
            </button>

            {perfil && (
              <div className="mt-6 bg-slate-50 rounded-2xl p-4">
                <p className="text-xs text-slate-500 mb-1">Busca personalizada para:</p>
                <p className="text-sm font-semibold text-slate-700">
                  {perfil.adultos} adulto{perfil.adultos > 1 ? 's' : ''}
                  {perfil.criancas > 0 ? `, ${perfil.criancas} criança${perfil.criancas > 1 ? 's' : ''}` : ''}
                  {perfil.pets ? ', pets' : ''}
                </p>
              </div>
            )}
          </div>
        )}

        {fase === 'carregando' && (
          <div className="flex flex-col items-center justify-center min-h-[60vh] px-5">
            <div className="w-20 h-20 bg-sky-100 rounded-full flex items-center justify-center mb-6">
              <Loader2 className="w-10 h-10 text-sky-500 animate-spin" />
            </div>
            <h2 className="text-xl font-bold text-slate-800 mb-2">Analisando praias...</h2>
            <p className="text-sm text-slate-500 text-center animate-pulse">{LOADING_MSGS[loadingMsg]}</p>
            <div className="mt-8 w-full max-w-xs space-y-2">
              {LOADING_MSGS.map((msg, i) => (
                <div key={i} className={`flex items-center gap-2 text-sm ${i <= loadingMsg ? 'text-slate-700' : 'text-slate-300'}`}>
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center ${i < loadingMsg ? 'bg-emerald-500' : i === loadingMsg ? 'bg-sky-500 animate-pulse' : 'bg-slate-200'}`}>
                    {i < loadingMsg && <span className="text-white text-[10px]">✓</span>}
                  </div>
                  {msg}
                </div>
              ))}
            </div>
          </div>
        )}

        {(fase === 'resultado' || fase === 'pago') && (
          <div className="px-5 pt-4">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-xl font-black text-slate-800">
                  {praias.length} opções encontradas
                </h2>
                <p className="text-sm text-slate-500">Para o seu perfil, agora</p>
              </div>
              {fase === 'pago' && (
                <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-2.5 py-1 rounded-full">
                  ✓ Desbloqueado
                </span>
              )}
            </div>

            <div className="space-y-4">
              {praias.map((praia, i) => (
                <PraiaCard
                  key={praia.id}
                  praia={praia}
                  rank={i + 1}
                  blurred={fase === 'resultado' && i > 0}
                />
              ))}
            </div>

            {fase === 'resultado' && (
              <div className="mt-5 bg-gradient-to-b from-white via-white to-slate-50 pt-2 rounded-2xl border border-slate-200 overflow-hidden">
                <div className="px-5 pb-5">
                  <p className="text-center text-sm text-slate-600 mb-4 font-medium">
                    🔒 Ver todas as opções com detalhes completos
                  </p>

                  {credGratis && (
                    <button
                      onClick={usarCreditoGratis}
                      className="w-full py-4 rounded-2xl bg-emerald-600 text-white font-bold text-base hover:bg-emerald-700 transition-colors mb-3"
                    >
                      ⭐ Usar crédito grátis de hoje
                    </button>
                  )}

                  <button
                    onClick={() => setShowPayModal(true)}
                    className="w-full py-4 rounded-2xl bg-sky-600 text-white font-bold text-base hover:bg-sky-700 transition-colors"
                  >
                    Ver resultados completos — R$ 2
                  </button>

                  <p className="text-center text-xs text-slate-400 mt-3">
                    Pix ou cartão · Liberação imediata
                  </p>
                </div>
              </div>
            )}

            {fase === 'pago' && (
              <div className="mt-6 bg-gradient-to-br from-sky-50 to-cyan-50 border border-sky-100 rounded-2xl p-4">
                <p className="font-bold text-sky-800 mb-1">💡 Quer planejar o dia inteiro?</p>
                <p className="text-sm text-sky-700 mb-3">
                  Gere um roteiro hora a hora com os melhores horários, sugestão de restaurante e alertas de chuva.
                </p>
                <button
                  onClick={() => router.push('/roteiro')}
                  className="w-full py-3 rounded-xl bg-sky-600 text-white font-bold text-sm hover:bg-sky-700 transition-colors"
                >
                  Planejar meu dia — R$ 10
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {showPayModal && (
        <PagamentoModal
          tipo="consulta"
          preco={2}
          onSuccess={() => {
            setShowPayModal(false)
            setFase('pago')
          }}
          onClose={() => setShowPayModal(false)}
        />
      )}
    </>
  )
}
