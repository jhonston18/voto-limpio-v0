'use client'

import { Candidate, getScoreColor, getScoreBgColor, getScoreLabel } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  X,
  MapPin,
  Building2,
  AlertTriangle,
  CheckCircle,
  AlertCircle,
  Scale,
  ExternalLink,
  TrendingUp,
  TrendingDown,
  Minus,
  FileText,
  Newspaper,
} from 'lucide-react'

interface CandidateModalProps {
  candidate: Candidate
  onClose: () => void
  onCompare: () => void
  isInCompareList: boolean
}

export function CandidateModal({
  candidate,
  onClose,
  onCompare,
  isInCompareList,
}: CandidateModalProps) {
  const scoreColor = getScoreColor(candidate.ai_score)
  const scoreBgColor = getScoreBgColor(candidate.ai_score)
  const scoreLabel = getScoreLabel(candidate.ai_score)

  const getScoreIcon = () => {
    if (candidate.ai_score >= 70) return <CheckCircle className="h-6 w-6 text-emerald-400" />
    if (candidate.ai_score >= 40) return <AlertCircle className="h-6 w-6 text-amber-400" />
    return <AlertTriangle className="h-6 w-6 text-red-400" />
  }

  const getSentimentIcon = () => {
    if (candidate.sentiment_score > 0.2) return <TrendingUp className="h-4 w-4 text-emerald-400" />
    if (candidate.sentiment_score < -0.2) return <TrendingDown className="h-4 w-4 text-red-400" />
    return <Minus className="h-4 w-4 text-muted-foreground" />
  }

  const getSentimentLabel = () => {
    if (candidate.sentiment_score > 0.2) return 'Positivo'
    if (candidate.sentiment_score < -0.2) return 'Negativo'
    return 'Neutral'
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-card border border-border rounded-xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-card border-b border-border p-4 flex items-start justify-between">
          <div className="flex-1 min-w-0 pr-4">
            <h2 className="text-xl font-bold text-foreground truncate">
              {candidate.full_name}
            </h2>
            <p className="text-sm text-muted-foreground">{candidate.party}</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-muted transition-colors"
          >
            <X className="h-5 w-5 text-muted-foreground" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {/* AI Score Section */}
          <div className={`p-4 rounded-xl border ${scoreBgColor}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {getScoreIcon()}
                <div>
                  <p className="text-sm text-muted-foreground">Puntuacion IA</p>
                  <p className={`text-3xl font-bold ${scoreColor}`}>
                    {candidate.ai_score}
                    <span className="text-sm font-normal text-muted-foreground">/100</span>
                  </p>
                </div>
              </div>
              <Badge
                variant="outline"
                className={`${scoreBgColor} ${scoreColor} border-0`}
              >
                {scoreLabel}
              </Badge>
            </div>
            <div className="mt-3 h-2 bg-muted rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  candidate.ai_score >= 70
                    ? 'bg-emerald-500'
                    : candidate.ai_score >= 40
                    ? 'bg-amber-500'
                    : 'bg-red-500'
                }`}
                style={{ width: `${candidate.ai_score}%` }}
              />
            </div>
          </div>

          {/* Info Badges */}
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary" className="text-sm">
              <Building2 className="h-3.5 w-3.5 mr-1.5" />
              {candidate.position}
            </Badge>
            <Badge variant="secondary" className="text-sm">
              <MapPin className="h-3.5 w-3.5 mr-1.5" />
              {candidate.region}
            </Badge>
            <Badge variant="secondary" className="text-sm">
              {getSentimentIcon()}
              <span className="ml-1.5">Sentimiento: {getSentimentLabel()}</span>
            </Badge>
          </div>

          {/* AI Analysis */}
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <FileText className="h-4 w-4 text-muted-foreground" />
              Analisis de IA
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {candidate.ai_analysis_summary}
            </p>
          </div>

          {/* Legal Background Warning */}
          {candidate.legal_background && (
            <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20">
              <h3 className="text-sm font-semibold text-red-400 flex items-center gap-2 mb-2">
                <AlertTriangle className="h-4 w-4" />
                Antecedentes Legales
              </h3>
              <p className="text-sm text-red-300/80">{candidate.legal_background}</p>
            </div>
          )}

          {/* News Sources */}
          {candidate.news_sources && candidate.news_sources.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                <Newspaper className="h-4 w-4 text-muted-foreground" />
                Fuentes de Noticias
              </h3>
              <div className="space-y-1.5">
                {candidate.news_sources.map((source, index) => (
                  <a
                    key={index}
                    href={source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors p-2 rounded-lg hover:bg-muted"
                  >
                    <ExternalLink className="h-3 w-3 flex-shrink-0" />
                    <span className="truncate">{new URL(source).hostname}</span>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="pt-3 border-t border-border flex gap-2">
            <Button
              variant={isInCompareList ? 'secondary' : 'default'}
              className="flex-1"
              onClick={onCompare}
            >
              <Scale className="h-4 w-4 mr-2" />
              {isInCompareList ? 'Quitar de Comparacion' : 'Agregar a Comparacion'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
