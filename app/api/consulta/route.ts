import { NextRequest, NextResponse } from 'next/server'
import { ConsultaRequest } from '@/lib/types'
import { rankPraias } from '@/lib/scoring'

export async function POST(req: NextRequest) {
  const body: ConsultaRequest = await req.json()
  const { lat, lng, perfil } = body

  await new Promise(r => setTimeout(r, 800))

  const praias = rankPraias(lat, lng, perfil, new Date())

  return NextResponse.json({ praias: praias.slice(0, 5) })
}
