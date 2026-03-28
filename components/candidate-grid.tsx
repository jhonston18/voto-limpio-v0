'use client'

import { useState } from 'react'
import { CandidateCard } from './candidate-card'
import { CandidateModal } from './candidate-modal'
import { ComparePanel } from './compare-panel'
import { Candidate } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Scale, X } from 'lucide-react'

interface CandidateGridProps {
  candidates: Candidate[]
}

export function CandidateGrid({ candidates }: CandidateGridProps) {
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null)
  const [compareList, setCompareList] = useState<Candidate[]>([])
  const [showCompare, setShowCompare] = useState(false)

  const handleCardClick = (candidate: Candidate) => {
    setSelectedCandidate(candidate)
  }

  const handleCompareToggle = (candidate: Candidate) => {
    setCompareList((prev) => {
      const exists = prev.find((c) => c.id === candidate.id)
      if (exists) {
        return prev.filter((c) => c.id !== candidate.id)
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), candidate]
      }
      return [...prev, candidate]
    })
  }

  const isInCompareList = (candidateId: string) => {
    return compareList.some((c) => c.id === candidateId)
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {candidates.map((candidate) => (
          <CandidateCard
            key={candidate.id}
            candidate={candidate}
            onClick={() => handleCardClick(candidate)}
            isSelected={isInCompareList(candidate.id)}
          />
        ))}
      </div>

      {selectedCandidate && (
        <CandidateModal
          candidate={selectedCandidate}
          onClose={() => setSelectedCandidate(null)}
          onCompare={() => {
            handleCompareToggle(selectedCandidate)
            setSelectedCandidate(null)
          }}
          isInCompareList={isInCompareList(selectedCandidate.id)}
        />
      )}

      {compareList.length > 0 && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2 p-2 rounded-full bg-card border border-border shadow-xl">
          <div className="flex items-center gap-1 px-3">
            {compareList.map((c) => (
              <div
                key={c.id}
                className="flex items-center gap-1 px-2 py-1 rounded-full bg-muted text-xs"
              >
                <span className="max-w-20 truncate">{c.full_name.split(' ')[0]}</span>
                <button
                  onClick={() => handleCompareToggle(c)}
                  className="hover:text-destructive"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
          <Button
            size="sm"
            onClick={() => setShowCompare(true)}
            disabled={compareList.length < 2}
            className="rounded-full"
          >
            <Scale className="h-4 w-4 mr-1" />
            Comparar ({compareList.length})
          </Button>
        </div>
      )}

      {showCompare && compareList.length >= 2 && (
        <ComparePanel
          candidates={compareList}
          onClose={() => setShowCompare(false)}
        />
      )}
    </>
  )
}
