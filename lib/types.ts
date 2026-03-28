export interface Candidate {
  id: string
  full_name: string
  dni: string
  party: string
  position: string
  region: string
  ai_score: number
  ai_analysis_summary: string
  sentiment_score: number
  legal_background: string | null
  news_sources: string[]
  created_at: string
  updated_at: string
}

export type ScoreLevel = 'high' | 'medium' | 'low'

export function getScoreLevel(score: number): ScoreLevel {
  if (score >= 70) return 'high'
  if (score >= 40) return 'low'
  return 'medium'
}

export function getScoreColor(score: number): string {
  const level = getScoreLevel(score)
  switch (level) {
    case 'high':
      return 'text-emerald-400'
    case 'medium':
      return 'text-amber-400'
    case 'low':
      return 'text-red-400'
  }
}

export function getScoreBgColor(score: number): string {
  const level = getScoreLevel(score)
  switch (level) {
    case 'high':
      return 'bg-emerald-500/10 border-emerald-500/20'
    case 'medium':
      return 'bg-amber-500/10 border-amber-500/20'
    case 'low':
      return 'bg-red-500/10 border-red-500/20'
  }
}

export function getScoreLabel(score: number): string {
  const level = getScoreLevel(score)
  switch (level) {
    case 'high':
      return 'Confiable'
    case 'medium':
      return 'Precaucion'
    case 'low':
      return 'Alto Riesgo'
  }
}
