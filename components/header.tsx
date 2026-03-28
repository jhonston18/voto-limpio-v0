import { Shield, Vote } from 'lucide-react'

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center h-9 w-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
            <Shield className="h-5 w-5 text-emerald-400" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-foreground leading-tight">Voto Limpio</h1>
            <p className="text-[10px] text-muted-foreground -mt-0.5">Elecciones Peru 2026</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Vote className="h-4 w-4" />
          <span className="hidden sm:inline">Transparencia con IA</span>
        </div>
      </div>
    </header>
  )
}
