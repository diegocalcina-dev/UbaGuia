'use client'
import { useState } from 'react'
import { X, Smartphone, CreditCard, CheckCircle, Loader2 } from 'lucide-react'

interface PagamentoModalProps {
  tipo: 'consulta' | 'roteiro'
  preco: number
  onSuccess: () => void
  onClose: () => void
}

type Metodo = 'pix' | 'cartao'
type Fase = 'escolha' | 'pix' | 'cartao' | 'processando' | 'sucesso'

export default function PagamentoModal({ tipo, preco, onSuccess, onClose }: PagamentoModalProps) {
  const [fase, setFase] = useState<Fase>('escolha')
  const [metodo, setMetodo] = useState<Metodo>('pix')

  const titulo = tipo === 'consulta' ? 'Consulta pontual' : 'Roteiro completo do dia'

  function simularPagamento() {
    setFase('processando')
    setTimeout(() => {
      setFase('sucesso')
      setTimeout(() => {
        onSuccess()
      }, 1400)
    }, 1800)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-slate-100">
          <div>
            <p className="text-xs font-medium text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full mb-1 inline-block">
              🔬 Modo Demonstração
            </p>
            <h2 className="text-lg font-bold text-slate-800">{titulo}</h2>
          </div>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-100">
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        <div className="px-5 py-4">
          {fase === 'escolha' && (
            <>
              <div className="flex items-center justify-between mb-6">
                <span className="text-slate-600">Valor:</span>
                <span className="text-3xl font-black text-slate-800">R$ {preco}</span>
              </div>

              <p className="text-sm text-slate-500 mb-4">Escolha como pagar:</p>

              <div className="grid grid-cols-2 gap-3 mb-5">
                <button
                  onClick={() => setMetodo('pix')}
                  className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-colors ${
                    metodo === 'pix'
                      ? 'border-sky-500 bg-sky-50'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <Smartphone className={`w-6 h-6 ${metodo === 'pix' ? 'text-sky-600' : 'text-slate-500'}`} />
                  <span className={`text-sm font-semibold ${metodo === 'pix' ? 'text-sky-700' : 'text-slate-600'}`}>
                    Pix
                  </span>
                  <span className="text-xs text-slate-400">Imediato</span>
                </button>

                <button
                  onClick={() => setMetodo('cartao')}
                  className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-colors ${
                    metodo === 'cartao'
                      ? 'border-sky-500 bg-sky-50'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <CreditCard className={`w-6 h-6 ${metodo === 'cartao' ? 'text-sky-600' : 'text-slate-500'}`} />
                  <span className={`text-sm font-semibold ${metodo === 'cartao' ? 'text-sky-700' : 'text-slate-600'}`}>
                    Cartão
                  </span>
                  <span className="text-xs text-slate-400">Crédito/Débito</span>
                </button>
              </div>

              {metodo === 'pix' && (
                <div className="bg-slate-50 rounded-2xl p-4 mb-5 text-center">
                  <div className="w-32 h-32 bg-slate-200 rounded-xl mx-auto mb-3 flex items-center justify-center">
                    <span className="text-4xl">🔳</span>
                  </div>
                  <p className="text-xs text-slate-500">QR Code Pix (Demonstração)</p>
                  <p className="text-xs text-slate-400 mt-1">Em produção, um QR code real apareceria aqui</p>
                </div>
              )}

              {metodo === 'cartao' && (
                <div className="bg-slate-50 rounded-2xl p-4 mb-5 space-y-3">
                  <div>
                    <label className="text-xs text-slate-500 mb-1 block">Número do cartão</label>
                    <div className="bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-sm text-slate-400">
                      4242 4242 4242 4242 (demo)
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs text-slate-500 mb-1 block">Validade</label>
                      <div className="bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-sm text-slate-400">12/28</div>
                    </div>
                    <div>
                      <label className="text-xs text-slate-500 mb-1 block">CVV</label>
                      <div className="bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-sm text-slate-400">123</div>
                    </div>
                  </div>
                </div>
              )}

              <button
                onClick={simularPagamento}
                className="w-full py-4 rounded-2xl bg-sky-600 text-white text-base font-bold hover:bg-sky-700 transition-colors"
              >
                Simular Pagamento — R$ {preco}
              </button>

              <p className="text-xs text-center text-slate-400 mt-3">
                ⚠️ Nenhum pagamento real será processado
              </p>
            </>
          )}

          {fase === 'processando' && (
            <div className="py-10 flex flex-col items-center gap-4">
              <Loader2 className="w-12 h-12 text-sky-500 animate-spin" />
              <p className="text-base font-semibold text-slate-700">Processando pagamento...</p>
              <p className="text-sm text-slate-400">Aguarde um instante</p>
            </div>
          )}

          {fase === 'sucesso' && (
            <div className="py-10 flex flex-col items-center gap-4">
              <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-12 h-12 text-emerald-600" />
              </div>
              <p className="text-xl font-bold text-slate-800">Pagamento confirmado!</p>
              <p className="text-sm text-slate-500">Liberando seu resultado...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
