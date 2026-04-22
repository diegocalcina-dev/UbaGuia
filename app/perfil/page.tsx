'use client'
import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Perfil } from '@/lib/types'
import { savePerfil, loadPerfil, PERFIL_PADRAO } from '@/lib/profile'
import { Check, ChevronRight, ChevronLeft, Minus, Plus } from 'lucide-react'
import { Suspense } from 'react'

const STEPS = ['Grupo', 'Pets', 'Atividade', 'Detalhes']

function PerfilForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const from = searchParams.get('from') ?? 'home'

  const [step, setStep] = useState(0)
  const [form, setForm] = useState<Perfil>(PERFIL_PADRAO)

  useEffect(() => {
    const saved = loadPerfil()
    if (saved) setForm(saved)
  }, [])

  function salvar() {
    savePerfil(form)
    if (from === 'consulta') router.push('/consulta')
    else if (from === 'roteiro') router.push('/roteiro')
    else router.push('/')
  }

  function adjust(field: 'adultos' | 'criancas', delta: number) {
    setForm(f => ({
      ...f,
      [field]: Math.max(field === 'adultos' ? 1 : 0, f[field] + delta),
    }))
  }

  const ATIVIDADES: { value: Perfil['atividade']; emoji: string; label: string; desc: string }[] = [
    { value: 'praia_tranquila', emoji: '🏖️', label: 'Praia tranquila', desc: 'Mar calmo, perfeito para relaxar' },
    { value: 'surf', emoji: '🏄', label: 'Surf', desc: 'Ondas fortes e longas' },
    { value: 'trilha', emoji: '🥾', label: 'Trilha', desc: 'Natureza e caminhadas' },
    { value: 'snorkel', emoji: '🤿', label: 'Snorkel', desc: 'Vida marinha e águas claras' },
    { value: 'todas', emoji: '✨', label: 'Tudo!', desc: 'Sem preferência específica' },
  ]

  const DISTANCIAS: { km: number; label: string }[] = [
    { km: 5, label: '5 km' },
    { km: 10, label: '10 km' },
    { km: 20, label: '20 km' },
    { km: 50, label: 'Qualquer' },
  ]

  return (
    <div className="flex flex-col min-h-[calc(100vh-28px)]">
      <div className="px-5 pt-14 pb-4">
        <div className="flex items-center gap-1 mb-2">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center gap-1 flex-1">
              <div className={`h-1.5 flex-1 rounded-full transition-colors ${i <= step ? 'bg-sky-500' : 'bg-slate-200'}`} />
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-400">Passo {step + 1} de {STEPS.length}</p>
      </div>

      <div className="flex-1 px-5">
        {step === 0 && (
          <div>
            <h2 className="text-2xl font-black text-slate-800 mb-1">Quem vai?</h2>
            <p className="text-slate-500 text-sm mb-8">Informe a composição do seu grupo</p>

            <div className="space-y-5">
              {([
                { field: 'adultos', label: 'Adultos', emoji: '🧑' },
                { field: 'criancas', label: 'Crianças', emoji: '👶' },
              ] as const).map(({ field, label, emoji }) => (
                <div key={field} className="flex items-center justify-between bg-slate-50 rounded-2xl px-5 py-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{emoji}</span>
                    <span className="font-semibold text-slate-700">{label}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => adjust(field, -1)}
                      className="w-9 h-9 rounded-full border-2 border-slate-300 flex items-center justify-center hover:border-sky-500 hover:text-sky-600 transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-6 text-center font-bold text-xl text-slate-800">{form[field]}</span>
                    <button
                      onClick={() => adjust(field, 1)}
                      className="w-9 h-9 rounded-full border-2 border-slate-300 flex items-center justify-center hover:border-sky-500 hover:text-sky-600 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}

              {form.criancas > 0 && (
                <button
                  onClick={() => setForm(f => ({ ...f, criancas_pequenas: !f.criancas_pequenas }))}
                  className={`w-full flex items-center gap-3 rounded-2xl px-5 py-4 border-2 transition-colors ${
                    form.criancas_pequenas ? 'border-sky-500 bg-sky-50' : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    form.criancas_pequenas ? 'border-sky-500 bg-sky-500' : 'border-slate-300'
                  }`}>
                    {form.criancas_pequenas && <Check className="w-3.5 h-3.5 text-white" />}
                  </div>
                  <div className="text-left">
                    <p className={`font-semibold text-sm ${form.criancas_pequenas ? 'text-sky-700' : 'text-slate-700'}`}>
                      Tem criança menor de 5 anos?
                    </p>
                    <p className="text-xs text-slate-400">Priorizamos praias com mar bem calmo</p>
                  </div>
                </button>
              )}
            </div>
          </div>
        )}

        {step === 1 && (
          <div>
            <h2 className="text-2xl font-black text-slate-800 mb-1">Vai levar pets?</h2>
            <p className="text-slate-500 text-sm mb-8">Filtraremos praias e restaurantes pet-friendly</p>

            <div className="grid grid-cols-2 gap-3">
              {[
                { value: true, emoji: '🐕', label: 'Sim, tenho pets' },
                { value: false, emoji: '🚫', label: 'Não' },
              ].map(opt => (
                <button
                  key={String(opt.value)}
                  onClick={() => setForm(f => ({ ...f, pets: opt.value }))}
                  className={`flex flex-col items-center gap-3 p-6 rounded-2xl border-2 transition-colors ${
                    form.pets === opt.value
                      ? 'border-sky-500 bg-sky-50'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <span className="text-4xl">{opt.emoji}</span>
                  <span className={`text-sm font-semibold ${form.pets === opt.value ? 'text-sky-700' : 'text-slate-600'}`}>
                    {opt.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-2xl font-black text-slate-800 mb-1">O que prefere?</h2>
            <p className="text-slate-500 text-sm mb-6">Escolha sua atividade principal</p>

            <div className="space-y-3">
              {ATIVIDADES.map(at => (
                <button
                  key={at.value}
                  onClick={() => setForm(f => ({ ...f, atividade: at.value }))}
                  className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl border-2 transition-colors ${
                    form.atividade === at.value
                      ? 'border-sky-500 bg-sky-50'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <span className="text-2xl">{at.emoji}</span>
                  <div className="text-left flex-1">
                    <p className={`font-bold text-sm ${form.atividade === at.value ? 'text-sky-700' : 'text-slate-700'}`}>
                      {at.label}
                    </p>
                    <p className="text-xs text-slate-400">{at.desc}</p>
                  </div>
                  {form.atividade === at.value && (
                    <div className="w-6 h-6 rounded-full bg-sky-500 flex items-center justify-center">
                      <Check className="w-3.5 h-3.5 text-white" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="text-2xl font-black text-slate-800 mb-1">Mais detalhes</h2>
            <p className="text-slate-500 text-sm mb-8">Quase lá! Só mais duas perguntas.</p>

            <div className="mb-7">
              <p className="font-semibold text-slate-700 mb-3">📍 Distância máxima que topa percorrer:</p>
              <div className="grid grid-cols-4 gap-2">
                {DISTANCIAS.map(d => (
                  <button
                    key={d.km}
                    onClick={() => setForm(f => ({ ...f, distanciaMaxKm: d.km }))}
                    className={`py-3 rounded-xl border-2 text-sm font-bold transition-colors ${
                      form.distanciaMaxKm === d.km
                        ? 'border-sky-500 bg-sky-50 text-sky-700'
                        : 'border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => setForm(f => ({ ...f, acessibilidade: !f.acessibilidade }))}
              className={`w-full flex items-center gap-3 rounded-2xl px-5 py-4 border-2 transition-colors ${
                form.acessibilidade ? 'border-sky-500 bg-sky-50' : 'border-slate-200 bg-white'
              }`}
            >
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                form.acessibilidade ? 'border-sky-500 bg-sky-500' : 'border-slate-300'
              }`}>
                {form.acessibilidade && <Check className="w-3.5 h-3.5 text-white" />}
              </div>
              <div className="text-left">
                <p className={`font-semibold text-sm ${form.acessibilidade ? 'text-sky-700' : 'text-slate-700'}`}>
                  ♿ Necessita de acessibilidade
                </p>
                <p className="text-xs text-slate-400">Priorizamos praias com acesso adaptado</p>
              </div>
            </button>
          </div>
        )}
      </div>

      <div className="px-5 pb-8 pt-6 flex gap-3">
        {step > 0 && (
          <button
            onClick={() => setStep(s => s - 1)}
            className="flex items-center gap-1 px-5 py-4 rounded-2xl border-2 border-slate-200 font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
            Voltar
          </button>
        )}

        {step < STEPS.length - 1 ? (
          <button
            onClick={() => setStep(s => s + 1)}
            className="flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl bg-sky-600 text-white font-bold text-base hover:bg-sky-700 transition-colors"
          >
            Próximo
            <ChevronRight className="w-5 h-5" />
          </button>
        ) : (
          <button
            onClick={salvar}
            className="flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl bg-emerald-600 text-white font-bold text-base hover:bg-emerald-700 transition-colors"
          >
            <Check className="w-5 h-5" />
            Salvar perfil
          </button>
        )}
      </div>

      <div className="fixed top-7 left-0 right-0 max-w-md mx-auto">
        <div className="px-5 pt-2 pb-2 bg-white border-b border-slate-100 flex items-center gap-3">
          <button
            onClick={() => router.push('/')}
            className="text-slate-400 hover:text-slate-600"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="font-semibold text-slate-700">Seu perfil</span>
        </div>
      </div>
    </div>
  )
}

export default function PerfilPage() {
  return (
    <Suspense>
      <PerfilForm />
    </Suspense>
  )
}
