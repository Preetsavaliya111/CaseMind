import { useState } from 'react'
import {
  Brain, ExternalLink, ShieldCheck, ThumbsDown, ThumbsUp,
  Sparkles, RefreshCw, FileText, Database, Layers
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button, Card, CardContent, CardHeader, CardTitle, Badge } from '@/components/ui'
import { MarkdownRenderer } from '@/features/chat/components/MarkdownRenderer'
import { aiService, type AIAnswer } from '@/features/chat/services/aiService'
import type { Ticket } from '@/types'
import { cn } from '@/utils'

interface AIAnalysisPanelProps {
  ticket: Ticket
}

export function AIAnalysisPanel({ ticket }: AIAnalysisPanelProps) {
  const navigate = useNavigate()
  const [analysis, setAnalysis] = useState<AIAnswer | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<'helpful' | 'not_helpful' | null>(null)
  const prompt = `Analyze case ${ticket.caseNumber}: ${ticket.title}. Has this happened before, what evidence is relevant, what is the likely root cause, and what should we do next?`

  const analyze = async () => {
    setLoading(true)
    setError(null)
    try {
      setAnalysis(await aiService.query(prompt))
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Case analysis could not be generated.')
    } finally {
      setLoading(false)
    }
  }

  const rate = async (rating: 'helpful' | 'not_helpful') => {
    if (!analysis) return
    await aiService.feedback(analysis.interaction_id, rating)
    setFeedback(rating)
  }

  return (
    <Card className="border-primary/30 bg-card/90 shadow-xl backdrop-blur-xl relative overflow-hidden">
      {/* Ambient header line */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-primary via-indigo-500 to-cyan-400" />

      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <CardTitle className="flex items-center gap-2.5 text-base font-bold text-foreground">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/15 text-primary shadow-sm">
              <Brain className="h-4 w-4" />
            </span>
            <span>Evidence-Backed Case Intelligence</span>
          </CardTitle>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/50 px-2.5 py-0.5 font-mono text-2xs text-muted-foreground">
              <ShieldCheck className="h-3 w-3 text-cyan-400" />
              Tenant Isolated
            </span>
            {analysis && (
              <Badge variant="outline" className="font-mono text-2xs text-primary border-primary/30 bg-primary/10">
                {analysis.model}
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {!analysis ? (
          <div className="space-y-4">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Cross-reference this case with reviewed resolutions, published runbooks, search-ready documents, and similar past incidents. Every recommendation includes source citations you can verify.
            </p>

            <div className="rounded-xl border border-border/80 bg-muted/20 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                <span>Zero Hallucination Guarantee</span>
              </div>
              <p className="mt-1 text-2xs leading-relaxed text-muted-foreground">
                When underlying evidence in your organization repository is sparse, CaseMind explicitly states that more context is needed rather than guessing.
              </p>
            </div>

            {error && (
              <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-3.5 text-xs text-destructive">
                <p className="font-semibold">Analysis Notice</p>
                <p className="mt-0.5">{error}</p>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button size="sm" onClick={analyze} loading={loading} className="gap-2 shadow-md">
                <Sparkles className="h-3.5 w-3.5" />
                Analyze This Case
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate('/chat', { state: { prompt } })}
                className="gap-2 border-border/80 text-muted-foreground hover:text-foreground"
              >
                <span>Open Evidence Workspace</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            {/* AI Synthesized Analysis Output */}
            <div className="rounded-xl border border-border/80 bg-background/80 p-5 shadow-inner">
              <div className="flex items-center justify-between border-b border-border/50 pb-3 mb-3">
                <span className="font-mono text-2xs uppercase tracking-wider font-semibold text-primary flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5" /> Synthesized Root Cause & Guidance
                </span>
                <span className="font-mono text-2xs text-muted-foreground">AI Output</span>
              </div>
              <MarkdownRenderer content={analysis.answer} />
            </div>

            {/* Citations & Evidence Section */}
            {analysis.citations.length > 0 && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-2xs uppercase tracking-wider font-semibold text-muted-foreground flex items-center gap-1.5">
                    <Layers className="h-3.5 w-3.5 text-primary" /> Verified Supporting Sources ({analysis.citations.length})
                  </span>
                  <span className="text-2xs text-muted-foreground">Click to inspect original source</span>
                </div>

                <div className="grid gap-2.5 sm:grid-cols-2">
                  {analysis.citations.map((citation) => {
                    const matchPercent = Math.round(citation.relevance_score * 100)
                    const isCase = citation.source_type.toLowerCase().includes('case')
                    const isDoc = citation.source_type.toLowerCase().includes('doc')

                    return (
                      <button
                        key={`${citation.key}-${citation.source_id}`}
                        onClick={() => navigate(citation.locator)}
                        className="group rounded-xl border border-border/80 bg-card p-3.5 text-left transition-all hover:border-primary/50 hover:bg-muted/30 hover:shadow-md"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5 min-w-0">
                            {isCase ? (
                              <Database className="h-3.5 w-3.5 text-violet-400 shrink-0" />
                            ) : isDoc ? (
                              <FileText className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                            ) : (
                              <Brain className="h-3.5 w-3.5 text-primary shrink-0" />
                            )}
                            <span className="text-xs font-semibold text-foreground truncate group-hover:text-primary transition-colors">
                              [{citation.key}] {citation.title}
                            </span>
                          </div>
                          <ExternalLink className="h-3 w-3 shrink-0 text-muted-foreground group-hover:text-foreground" />
                        </div>

                        <p className="mt-2 line-clamp-2 text-2xs text-muted-foreground leading-relaxed">
                          {citation.excerpt}
                        </p>

                        <div className="mt-2.5 pt-2 border-t border-border/50 flex items-center justify-between font-mono text-2xs">
                          <span className="text-muted-foreground uppercase">{citation.source_type}</span>
                          <span className={`font-bold ${matchPercent >= 90 ? 'text-emerald-400' : matchPercent >= 75 ? 'text-primary' : 'text-yellow-400'}`}>
                            {matchPercent}% Relevance
                          </span>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Bottom Governance and Rating Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-4 text-2xs text-muted-foreground">
              <span>
                Generated via {analysis.model}. Human verification required prior to resolution.
              </span>

              <div className="flex items-center gap-2">
                <span className="font-medium text-foreground">Accurate?</span>
                <button
                  type="button"
                  aria-label="Helpful analysis"
                  className={cn(
                    'flex items-center gap-1 rounded-md px-2 py-1 transition-colors border border-transparent',
                    feedback === 'helpful'
                      ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                      : 'hover:bg-muted hover:text-foreground'
                  )}
                  onClick={() => rate('helpful')}
                >
                  <ThumbsUp className="h-3.5 w-3.5" />
                  <span>Helpful</span>
                </button>
                <button
                  type="button"
                  aria-label="Not helpful analysis"
                  className={cn(
                    'flex items-center gap-1 rounded-md px-2 py-1 transition-colors border border-transparent',
                    feedback === 'not_helpful'
                      ? 'bg-destructive/15 text-destructive border-destructive/30'
                      : 'hover:bg-muted hover:text-foreground'
                  )}
                  onClick={() => rate('not_helpful')}
                >
                  <ThumbsDown className="h-3.5 w-3.5" />
                  <span>Inaccurate</span>
                </button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 px-2 text-2xs font-mono ml-1"
                  onClick={analyze}
                  loading={loading}
                >
                  <RefreshCw className="h-3 w-3 mr-1" />
                  Rerun
                </Button>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
