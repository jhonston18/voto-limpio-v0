'use client'

import { Candidate, getScoreColor, getScoreLabel } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { X, CheckCircle, AlertCircle, AlertTriangle, TrendingUp, TrendingDown, Minus } from 'lucide-react'

interface ComparePanelProps {
  candidates: Candidate[]
  onClose: () => void
}

export function ComparePanel({ candidates, onClose }: ComparePanelProps) {
  const getScoreIcon = (score: number) => {
    if (score >= 70) return <CheckCircle className="h-5 w-5 text-emerald-400" />
    if (score >= 40) return <AlertCircle className="h-5 w-5 text-amber-400" />
    return <AlertTriangle className="h-5 w-5 text-red-400" />
  }

  const getSentimentIcon = (score: number) => {
    if (score > 0.2) return <TrendingUp className="h-4 w-4 text-emerald-400" />
    if (score < -0.2) return <TrendingDown className="h-4 w-4 text-red-400" />
    return <Minus className="h-4 w-4 text-muted-foreground" />
  }

  const getBestScore = () => {
    return Math.max(...candidates.map((c) => c.ai_score))
  }

  const bestScore = getBestScore()

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-card border border-border rounded-xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-card border-b border-border p-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-foreground">Comparar Candidatos</h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-muted transition-colors"
          >
            <X className="h-5 w-5 text-muted-foreground" />
          </button>
        </div>

        <div className="p-5">
          <div
            className="grid gap-4"
            style={{ gridTemplateColumns: `repeat(${candidates.length}, minmax(0, 1fr))` }}
          >
            {candidates.map((candidate) => (
              <div key={candidate.id} className="space-y-4">
                {/* Header */}
                <div className="text-center pb-4 border-b border-border">
                  <h3 className="font-bold text-foreground truncate">{candidate.full_name}</h3>
                  <p className="text-sm text-muted-foreground truncate">{candidate.party}</p>
                </div>

                {/* AI Score */}
                <div className="text-center">
                  <p className="text-xs text-muted-foreground mb-1">Puntuacion IA</p>
                  <div className="flex items-center justify-center gap-2">
                    {getScoreIcon(candidate.ai_score)}
                    <span className={`text-2xl font-bold ${getScoreColor(candidate.ai_score)}`}>
                      {candidate.ai_score}
                    </span>
                    {candidate.ai_score === bestScore && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400">
                        MEJOR
                      </span>
                    )}
                  </div>
                  <p className={`text-xs mt-1 ${getScoreColor(candidate.ai_score)}`}>
                    {getScoreLabel(candidate.ai_score)}
                  </p>
                </div>

                {/* Position */}
                <div className="text-center">
                  <p className="text-xs text-muted-foreground mb-1">Cargo</p>
                  <p className="text-sm font-medium text-foreground">{candidate.position}</p>
                </div>

                {/* Region */}
                <div className="text-center">
                  <p className="text-xs text-muted-foreground mb-1">Region</p>
                  <p className="text-sm font-medium text-foreground">{candidate.region}</p>
                </div>

                {/* Sentiment */}
                <div className="text-center">
                  <p className="text-xs text-muted-foreground mb-1">Sentimiento Publico</p>
                  <div className="flex items-center justify-center gap-1">
                    {getSentimentIcon(candidate.sentiment_score)}
                    <span className="text-sm text-foreground">
                      {candidate.sentiment_score > 0.2
                        ? 'Positivo'
                        : candidate.sentiment_score < -0.2
                        ? 'Negativo'
                        : 'Neutral'}
                    </span>
                  </div>
                </div>

                {/* Legal Background */}
                <div className="text-center">
                  <p className="text-xs text-muted-foreground mb-1">Antecedentes</p>
                  {candidate.legal_background ? (
                    <div className="p-2 rounded-lg bg-red-500/10 border border-red-500/20">
                      <p className="text-xs text-red-400 line-clamp-3">
                        {candidate.legal_background}
                      </p>
                    </div>
                  ) : (
                    <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                      <p className="text-xs text-emerald-400">Sin antecedentes reportados</p>
                    </div>
                  )}
                </div>

                {/* AI Analysis */}
                <div>
                  <p className="text-xs text-muted-foreground mb-1 text-center">Resumen IA</p>
                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-4">
                    {candidate.ai_analysis_summary}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-border">
            <Button variant="outline" className="w-full" onClick={onClose}>
              Cerrar Comparacion
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
