'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Candidate, getScoreColor, getScoreBgColor, getScoreLabel } from '@/lib/types'
import { MapPin, Building2, AlertTriangle, CheckCircle, AlertCircle } from 'lucide-react'

interface CandidateCardProps {
  candidate: Candidate
  onClick: () => void
  isSelected?: boolean
}

export function CandidateCard({ candidate, onClick, isSelected }: CandidateCardProps) {
  const scoreColor = getScoreColor(candidate.ai_score)
  const scoreBgColor = getScoreBgColor(candidate.ai_score)
  const scoreLabel = getScoreLabel(candidate.ai_score)

  const getScoreIcon = () => {
    if (candidate.ai_score >= 70) return <CheckCircle className="h-4 w-4 text-emerald-400" />
    if (candidate.ai_score >= 40) return <AlertCircle className="h-4 w-4 text-amber-400" />
    return <AlertTriangle className="h-4 w-4 text-red-400" />
  }

  return (
    <Card
      className={`cursor-pointer transition-all duration-200 hover:scale-[1.02] hover:shadow-lg border-border/50 bg-card/50 backdrop-blur-sm ${
        isSelected ? 'ring-2 ring-primary' : ''
      }`}
      onClick={onClick}
    >
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-foreground truncate text-lg">
              {candidate.full_name}
            </h3>
            <p className="text-sm text-muted-foreground mt-0.5">{candidate.party}</p>
          </div>
          <div
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border ${scoreBgColor}`}
          >
            {getScoreIcon()}
            <span className={`text-sm font-bold ${scoreColor}`}>
              {candidate.ai_score}
            </span>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <Badge variant="secondary" className="text-xs font-normal">
            <Building2 className="h-3 w-3 mr-1" />
            {candidate.position}
          </Badge>
          <Badge variant="secondary" className="text-xs font-normal">
            <MapPin className="h-3 w-3 mr-1" />
            {candidate.region}
          </Badge>
        </div>

        <div className="mt-4 pt-3 border-t border-border/50">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Nivel de Confianza</span>
            <span className={`font-medium ${scoreColor}`}>{scoreLabel}</span>
          </div>
          <div className="mt-2 h-1.5 bg-muted rounded-full overflow-hidden">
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

        {candidate.legal_background && (
          <div className="mt-3 p-2 rounded-md bg-red-500/10 border border-red-500/20">
            <p className="text-xs text-red-400 flex items-start gap-1.5">
              <AlertTriangle className="h-3.5 w-3.5 mt-0.5 flex-shrink-0" />
              <span className="line-clamp-2">{candidate.legal_background}</span>
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
