'use client'
import { useRouter } from 'next/navigation'
import { ArrowLeft, User } from 'lucide-react'

interface HeaderProps {
  title: string
  showBack?: boolean
  showProfile?: boolean
}

export default function Header({ title, showBack = true, showProfile = false }: HeaderProps) {
  const router = useRouter()

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-white border-b border-slate-100 max-w-md mx-auto">
      <div className="flex items-center justify-between px-4 h-14">
        {showBack ? (
          <button
            onClick={() => router.back()}
            className="flex items-center justify-center w-9 h-9 rounded-full hover:bg-slate-100 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-slate-700" />
          </button>
        ) : (
          <div className="w-9" />
        )}

        <h1 className="text-base font-semibold text-slate-800">{title}</h1>

        {showProfile ? (
          <button
            onClick={() => router.push('/perfil')}
            className="flex items-center justify-center w-9 h-9 rounded-full bg-sky-100 hover:bg-sky-200 transition-colors"
          >
            <User className="w-5 h-5 text-sky-700" />
          </button>
        ) : (
          <div className="w-9" />
        )}
      </div>
    </header>
  )
}
