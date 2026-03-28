import { createClient } from '@/lib/supabase/server'
import { Header } from '@/components/header'
import { CandidateGrid } from '@/components/candidate-grid'
import { SearchFilters } from '@/components/search-filters'
import { Candidate } from '@/lib/types'
import { Shield, Users, AlertTriangle, CheckCircle } from 'lucide-react'

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function Home({ searchParams }: PageProps) {
  const params = await searchParams
  const search = typeof params.search === 'string' ? params.search : ''
  const party = typeof params.party === 'string' ? params.party : ''
  const region = typeof params.region === 'string' ? params.region : ''
  const scoreFilter = typeof params.score === 'string' ? params.score : ''

  const supabase = await createClient()
  
  let query = supabase
    .from('candidates')
    .select('*')
    .order('ai_score', { ascending: false })

  if (search) {
    query = query.or(`full_name.ilike.%${search}%,party.ilike.%${search}%`)
  }

  if (party) {
    query = query.eq('party', party)
  }

  if (region) {
    query = query.eq('region', region)
  }

  if (scoreFilter === 'high') {
    query = query.gte('ai_score', 70)
  } else if (scoreFilter === 'medium') {
    query = query.gte('ai_score', 40).lt('ai_score', 70)
  } else if (scoreFilter === 'low') {
    query = query.lt('ai_score', 40)
  }

  const { data: candidates, error } = await query

  if (error) {
    console.error('Error fetching candidates:', error)
  }

  const allCandidates = (candidates || []) as Candidate[]

  // Get unique parties and regions for filters
  const { data: allData } = await supabase
    .from('candidates')
    .select('party, region')
  
  const parties = [...new Set((allData || []).map((c) => c.party))].sort()
  const regions = [...new Set((allData || []).map((c) => c.region))].sort()

  // Calculate stats
  const totalCandidates = allCandidates.length
  const highTrust = allCandidates.filter((c) => c.ai_score >= 70).length
  const withIssues = allCandidates.filter((c) => c.legal_background).length

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm mb-4">
            <Shield className="h-4 w-4" />
            <span>Analisis potenciado por Inteligencia Artificial</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Conoce a tus candidatos
            <br />
            <span className="text-emerald-400">antes de votar</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            Voto Limpio utiliza inteligencia artificial para analizar la trayectoria,
            antecedentes y presencia mediatica de los candidatos a las elecciones Peru 2026.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8 max-w-2xl mx-auto">
          <div className="text-center p-4 rounded-xl bg-card border border-border">
            <div className="flex items-center justify-center h-10 w-10 mx-auto mb-2 rounded-lg bg-muted">
              <Users className="h-5 w-5 text-muted-foreground" />
            </div>
            <p className="text-2xl font-bold text-foreground">{totalCandidates}</p>
            <p className="text-xs text-muted-foreground">Candidatos</p>
          </div>
          <div className="text-center p-4 rounded-xl bg-card border border-border">
            <div className="flex items-center justify-center h-10 w-10 mx-auto mb-2 rounded-lg bg-emerald-500/10">
              <CheckCircle className="h-5 w-5 text-emerald-400" />
            </div>
            <p className="text-2xl font-bold text-emerald-400">{highTrust}</p>
            <p className="text-xs text-muted-foreground">Alta Confianza</p>
          </div>
          <div className="text-center p-4 rounded-xl bg-card border border-border">
            <div className="flex items-center justify-center h-10 w-10 mx-auto mb-2 rounded-lg bg-red-500/10">
              <AlertTriangle className="h-5 w-5 text-red-400" />
            </div>
            <p className="text-2xl font-bold text-red-400">{withIssues}</p>
            <p className="text-xs text-muted-foreground">Con Antecedentes</p>
          </div>
        </div>

        {/* Search and Filters */}
        <SearchFilters
          parties={parties}
          regions={regions}
          currentSearch={search}
          currentParty={party}
          currentRegion={region}
          currentScore={scoreFilter}
        />

        {/* Candidate Grid */}
        {allCandidates.length > 0 ? (
          <CandidateGrid candidates={allCandidates} />
        ) : (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-muted mb-4">
              <Users className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              No se encontraron candidatos
            </h3>
            <p className="text-muted-foreground">
              Intenta ajustar los filtros de busqueda
            </p>
          </div>
        )}

        {/* Disclaimer */}
        <div className="mt-12 p-4 rounded-xl bg-muted/50 border border-border text-center">
          <p className="text-xs text-muted-foreground">
            La informacion presentada es generada por IA con fines informativos.
            Siempre verifica la informacion con fuentes oficiales antes de tomar decisiones.
          </p>
        </div>
      </main>
    </div>
  )
}
