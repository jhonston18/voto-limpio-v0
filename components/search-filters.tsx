'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useCallback, useState, useTransition } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Search, X, Filter } from 'lucide-react'

interface SearchFiltersProps {
  parties: string[]
  regions: string[]
  currentSearch: string
  currentParty: string
  currentRegion: string
  currentScore: string
}

export function SearchFilters({
  parties,
  regions,
  currentSearch,
  currentParty,
  currentRegion,
  currentScore,
}: SearchFiltersProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isPending, startTransition] = useTransition()
  const [search, setSearch] = useState(currentSearch)

  const createQueryString = useCallback(
    (updates: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString())
      Object.entries(updates).forEach(([key, value]) => {
        if (value === null || value === '') {
          params.delete(key)
        } else {
          params.set(key, value)
        }
      })
      return params.toString()
    },
    [searchParams]
  )

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    startTransition(() => {
      router.push(`/?${createQueryString({ search })}`)
    })
  }

  const handleFilterChange = (key: string, value: string) => {
    startTransition(() => {
      router.push(`/?${createQueryString({ [key]: value === 'all' ? null : value })}`)
    })
  }

  const handleClearFilters = () => {
    setSearch('')
    startTransition(() => {
      router.push('/')
    })
  }

  const hasActiveFilters = currentSearch || currentParty || currentRegion || currentScore

  return (
    <div className="mb-8 space-y-4">
      {/* Search Bar */}
      <form onSubmit={handleSearchSubmit} className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Buscar por nombre o partido..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10 pr-4 h-12 bg-card border-border"
        />
        {search && (
          <button
            type="button"
            onClick={() => {
              setSearch('')
              handleFilterChange('search', '')
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded hover:bg-muted"
          >
            <X className="h-4 w-4 text-muted-foreground" />
          </button>
        )}
      </form>

      {/* Filters Row */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Filter className="h-4 w-4" />
          <span className="hidden sm:inline">Filtros:</span>
        </div>

        <Select
          value={currentParty || 'all'}
          onValueChange={(value) => handleFilterChange('party', value)}
        >
          <SelectTrigger className="w-[160px] bg-card">
            <SelectValue placeholder="Partido" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos los partidos</SelectItem>
            {parties.map((party) => (
              <SelectItem key={party} value={party}>
                {party}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={currentRegion || 'all'}
          onValueChange={(value) => handleFilterChange('region', value)}
        >
          <SelectTrigger className="w-[160px] bg-card">
            <SelectValue placeholder="Region" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas las regiones</SelectItem>
            {regions.map((region) => (
              <SelectItem key={region} value={region}>
                {region}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={currentScore || 'all'}
          onValueChange={(value) => handleFilterChange('score', value)}
        >
          <SelectTrigger className="w-[160px] bg-card">
            <SelectValue placeholder="Confianza" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos los niveles</SelectItem>
            <SelectItem value="high">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Alta Confianza
              </span>
            </SelectItem>
            <SelectItem value="medium">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-amber-500" />
                Precaucion
              </span>
            </SelectItem>
            <SelectItem value="low">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-red-500" />
                Alto Riesgo
              </span>
            </SelectItem>
          </SelectContent>
        </Select>

        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClearFilters}
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4 mr-1" />
            Limpiar
          </Button>
        )}

        {isPending && (
          <span className="text-xs text-muted-foreground animate-pulse">
            Cargando...
          </span>
        )}
      </div>
    </div>
  )
}
