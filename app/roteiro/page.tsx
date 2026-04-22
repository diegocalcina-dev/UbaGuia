'use client'
import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { loadPerfil } from '@/lib/profile'
import { ItemRoteiro } from '@/lib/types'
import { REGIOES } from '@/lib/mock-data'
import Header from '@/components/Header'
import PagamentoModal from '@/components/PagamentoModal'
import RoteiroDayCard from '@/components/RoteiroDayCard'
import { Loader2, Share2, RefreshCw, CalendarDays, Clock, MapPin, ChevronRight } from 'lucide-react'

type Fase = 'formulario' | 'carregando' | 'preview' | 'pago'

const LOADING_MSGS = [
  'Analisando lotação por horário...',
  'Selecionando melhores praias...',
  'Verificando previsão do tempo...',
  'Montando seu roteiro personalizado...',
]

export default function RoteiroPage() {
  const router = useRouter()
  const [fase, setFase] = useState<Fase>('formulario')
  const [itens, setItens] = useState<ItemRoteiro[]>([])
  const [avisoClimatico, setAvisoClimatico] = useState<string | undefined>()
  const [showPayModal, setShowPayModal] = useState(false)
  const [loadingMsg, setLoadingMsg] = useState(0)
  const [regeneracoes, setRegeneracoes] = useState(0)

  const hoje = new Date().toISOString().split('T')[0]
  const [form, setForm] = useState({
    data: hoje,
    horaInicio: '08:00',
    horaFim: '18:00',
    regiao: 'centro',
  })

  useEffect(() => {
    if (!loadPerfil()) {
      router.push('/perfil?from=roteiro')
    }
  }, [router])

  useEffect(() => {
    if (fase !== 'carregando') return
    const interval = setInterval(() => {
      setLoadingMsg(m => (m + 1) % LOADING_MSGS.length)
    }, 900)
    return () => clearInterval(interval)
  }, [fase])

  const gerarRoteiro = useCallback(async () => {
    setFase('carregando')
    const perfil = loadPerfil()
    if (!perfil) return

    const res = await fetch('/api/roteiro', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ perfil, ...form }),
    })
    const data = await res.json()
    setItens(data.itens)
    setAvisoClimatico(data.avisoClimatico)
    setFase('preview')
  }, [form])

  function regenerar() {
    if (regeneracoes >= 3) return
    setRegeneracoes(r => r + 1)
    gerarRoteiro()
  }

  function compartilharWhatsApp() {
    const texto = itens
      .map(i => `${i.horario} — ${i.titulo}: ${i.descricao}`)
      .join('\n')
    const url = `https://wa.me/?text=${encodeURIComponent('Meu roteiro UbatubaGuia:\n\n' + texto)}`
    window.open(url, '_blank')
  }

  const perfil = loadPerfil()

  return (
    <>
      <Header title="Planejar meu dia" showBack />

      <div className="pt-14 pb-8">
        {fase === 'formulario' && (
          <div className="px-5 pt-6">
            <div className="mb-8">
              <h2 className="text-2xl font-black text-slate-800 mb-2">Planeje seu dia</h2>
              <p className="text-slate-500 text-sm">
                Vamos criar um roteiro hora a hora personalizado para você aproveitar Ubatuba ao máximo.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                  <CalendarDays className="w-4 h-4 text-sky-500" />
                  Data
                </label>
                <input
                  type="date"
                  value={form.data}
                  min={hoje}
                  onChange={e => setForm(f => ({ ...f, data: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-700 font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                    <Clock className="w-4 h-4 text-sky-500" />
                    Início
                  </label>
                  <input
                    type="time"
                    value={form.horaInicio}
                    onChange={e => setForm(f => ({ ...f, horaInicio: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-700 font-medium"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                    <Clock className="w-4 h-4 text-slate-400" />
                    Encerramento
                  </label>
                  <input
                    type="time"
                    value={form.horaFim}
                    onChange={e => setForm(f => ({ ...f, horaFim: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-700 font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                  <MapPin className="w-4 h-4 text-sky-500" />
                  Região de hospedagem
                </label>
                <select
                  value={form.regiao}
                  onChange={e => setForm(f => ({ ...f, regiao: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-700 font-medium"
                >
                  {Object.entries(REGIOES).map(([key, r]) => (
                    <option key={key} value={key}>{r.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {perfil && (
              <div className="mt-5 bg-slate-50 rounded-2xl p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-500 mb-0.5">Roteiro para:</p>
                    <p className="text-sm font-semibold text-slate-700">
                      {perfil.adultos} adulto{perfil.adultos > 1 ? 's' : ''}
                      {perfil.criancas > 0 ? `, ${perfil.criancas} criança${perfil.criancas > 1 ? 's' : ''}` : ''}
                      {perfil.pets ? ', 🐾' : ''}
                    </p>
                  </div>
                  <button
                    onClick={() => router.push('/perfil?from=roteiro')}
                    className="text-xs text-sky-600 font-semibold"
                  >
                    Editar
                  </button>
                </div>
              </div>
            )}

            <button
              onClick={gerarRoteiro}
              className="w-full flex items-center justify-center gap-2 mt-6 py-4 rounded-2xl bg-sky-600 text-white font-bold text-base hover:bg-sky-700 transition-colors"
            >
              Gerar roteiro
              <ChevronRight className="w-5 h-5" />
            </button>

            <p className="text-center text-xs text-slate-400 mt-3">
              Preview gratuito · Roteiro completo por R$ 10
            </p>
          </div>
        )}

        {fase === 'carregando' && (
          <div className="flex flex-col items-center justify-center min-h-[60vh] px-5">
            <div className="w-20 h-20 bg-sky-100 rounded-full flex items-center justify-center mb-6">
              <Loader2 className="w-10 h-10 text-sky-500 animate-spin" />
            </div>
            <h2 className="text-xl font-bold text-slate-800 mb-2">Montando seu roteiro...</h2>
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

        {(fase === 'preview' || fase === 'pago') && (
          <div className="px-5 pt-4">
            <div className="flex items-start justify-between mb-5">
              <div>
                <h2 className="text-xl font-black text-slate-800">
                  {fase === 'pago' ? '✅ Seu roteiro' : 'Preview do roteiro'}
                </h2>
                <p className="text-sm text-slate-500">
                  {form.horaInicio} — {form.horaFim} · {REGIOES[form.regiao]?.label}
                </p>
              </div>
              {fase === 'pago' && regeneracoes < 3 && (
                <button
                  onClick={regenerar}
                  className="flex items-center gap-1.5 text-sm text-sky-600 font-semibold border border-sky-200 rounded-xl px-3 py-2 hover:bg-sky-50"
                >
                  <RefreshCw className="w-4 h-4" />
                  Regenerar ({3 - regeneracoes})
                </button>
              )}
            </div>

            {avisoClimatico && (
              <div className="mb-4 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 flex items-start gap-2">
                <span className="text-lg">⚠️</span>
                <p className="text-sm text-amber-800 font-medium">{avisoClimatico}</p>
              </div>
            )}

            <div className="mb-2">
              {itens.slice(0, fase === 'preview' ? 2 : itens.length).map((item, i, arr) => (
                <RoteiroDayCard key={i} item={item} isLast={i === arr.length - 1} />
              ))}
            </div>

            {fase === 'preview' && itens.length > 2 && (
              <div className="relative">
                <div className="space-y-3 opacity-20 pointer-events-none blur-[2px]">
                  {itens.slice(2).map((item, i, arr) => (
                    <RoteiroDayCard key={i} item={item} isLast={i === arr.length - 1} />
                  ))}
                </div>

                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-transparent via-white/80 to-white rounded-2xl pt-8">
                  <div className="text-center px-6">
                    <div className="w-14 h-14 bg-sky-100 rounded-full flex items-center justify-center text-2xl mx-auto mb-3">
                      🔒
                    </div>
                    <p className="font-bold text-slate-800 mb-1">
                      +{itens.length - 2} etapas no roteiro completo
                    </p>
                    <p className="text-sm text-slate-500 mb-4">
                      Almoço, tarde e horário de retorno incluídos
                    </p>
                    <button
                      onClick={() => setShowPayModal(true)}
                      className="w-full py-4 rounded-2xl bg-sky-600 text-white font-bold text-base hover:bg-sky-700 transition-colors"
                    >
                      Ver roteiro completo — R$ 10
                    </button>
                    <p className="text-xs text-slate-400 mt-2">
                      Até 3 regenerações gratuitas incluídas
                    </p>
                  </div>
                </div>
              </div>
            )}

            {fase === 'pago' && (
              <div className="mt-6 space-y-3">
                <button
                  onClick={compartilharWhatsApp}
                  className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-emerald-600 text-white font-bold hover:bg-emerald-700 transition-colors"
                >
                  <Share2 className="w-5 h-5" />
                  Compartilhar via WhatsApp
                </button>

                <button
                  onClick={() => { setFase('formulario'); setItens([]) }}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl border border-slate-200 text-slate-600 font-semibold hover:bg-slate-50 text-sm"
                >
                  Criar outro roteiro
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {showPayModal && (
        <PagamentoModal
          tipo="roteiro"
          preco={10}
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
