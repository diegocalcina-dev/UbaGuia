import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'UbatubaGuia — Praias sem estresse',
  description: 'Encontre a praia perfeita para você agora. Filtros de perfil, lotação em tempo real e roteiro personalizado.',
  manifest: '/manifest.json',
  icons: { apple: '/icon-192.png' },
}

export const viewport: Viewport = {
  themeColor: '#0284c7',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <div className="min-h-screen bg-slate-100">
          <main className="max-w-md mx-auto min-h-screen bg-white shadow-sm relative">
            <div className="fixed top-0 left-0 right-0 z-50 max-w-md mx-auto">
              <div className="bg-amber-400 text-amber-900 text-center py-1.5 px-4 text-xs font-semibold">
                🔬 Modo Demonstração — pagamentos são simulados
              </div>
            </div>
            <div className="pt-7">
              {children}
            </div>
          </main>
        </div>
      </body>
    </html>
  )
}
