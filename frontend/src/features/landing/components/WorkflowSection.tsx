import { useState } from 'react'
import {
  Brain, CheckCircle2, ChevronRight, Cpu,
  FileSearch, Sparkles, ThumbsUp,
  Ticket
} from 'lucide-react'

interface WorkflowNode {
  id: number
  title: string
  subtitle: string
  description: string
  technicalDetails: string
  icon: React.ElementType
  color: string
}

const workflowNodes: WorkflowNode[] = [
  {
    id: 1,
    title: 'Incoming Ticket',
    subtitle: 'Issue Reception & Classification',
    description: 'An incident enters via API or workspace creation with priority, category, tags, and customer problem statement.',
    technicalDetails: 'Tenant-scoped PostgreSQL persistence with immutable audit log event generation.',
    icon: Ticket,
    color: 'from-blue-500 to-indigo-600',
  },
  {
    id: 2,
    title: 'AI Analysis',
    subtitle: 'Semantic & Causal Extraction',
    description: 'CaseMind analyzes technical symptoms, error messages, and customer sentiment to isolate the exact malfunction.',
    technicalDetails: 'Syntactic parsing, intent identification, and severity classification pipeline.',
    icon: Brain,
    color: 'from-indigo-500 to-violet-600',
  },
  {
    id: 3,
    title: 'Retrieval',
    subtitle: 'Hybrid Vector & Text Search',
    description: 'Searches historical cases, uploaded PDFs/DOCXs, curated Knowledge articles, and verified Organizational Memory.',
    technicalDetails: 'Tenant-filtered Qdrant vector retrieval paired with Gemini dense embeddings.',
    icon: FileSearch,
    color: 'from-violet-500 to-purple-600',
  },
  {
    id: 4,
    title: 'Evidence Ranking',
    subtitle: 'Relevance Scoring & Validation',
    description: 'Ranks retrieved records by contextual relevance, recency, and verification status, filtering out noisy outliers.',
    technicalDetails: 'Cosine similarity thresholding with citation verification and source provenance links.',
    icon: Cpu,
    color: 'from-purple-500 to-cyan-500',
  },
  {
    id: 5,
    title: 'Resolution Recommendation',
    subtitle: 'Synthesized Fix with Citations',
    description: 'Generates actionable, step-by-step resolution guidance backed directly by links to the cited historical evidence.',
    technicalDetails: 'Server-side Groq / Gemini chat generation with strict grounding instructions.',
    icon: Sparkles,
    color: 'from-cyan-500 to-emerald-500',
  },
  {
    id: 6,
    title: 'Feedback & Improvement',
    subtitle: 'Organizational Memory Enrichment',
    description: 'Support engineers verify the resolution. Once marked successful, the lesson is preserved as Organizational Memory.',
    technicalDetails: 'Persisted interaction rating and memory promotion workflow for ongoing team mastery.',
    icon: ThumbsUp,
    color: 'from-emerald-500 to-teal-600',
  },
]

export function WorkflowSection() {
  const [activeNode, setActiveNode] = useState<number>(1)

  return (
    <section id="how-it-works" className="border-y border-border/80 bg-card/40 py-20 sm:py-28">
      <div className="marketing-container">
        <div className="max-w-3xl">
          <span className="marketing-eyebrow">End-to-End Orchestration</span>
          <h2 className="marketing-heading">
            From incoming ticket to permanent organizational intelligence.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground">
            A reliable, human-in-the-loop workflow connecting every stage of support investigation with verifiable data.
          </p>
        </div>

        {/* Workflow Horizontal Stepper & Connections */}
        <div className="mt-16">
          {/* Top Process Flow Bar */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {workflowNodes.map((node) => {
              const Icon = node.icon
              const isSelected = activeNode === node.id

              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setActiveNode(node.id)}
                  className={`group relative text-left rounded-xl p-4 border transition-all duration-300 ${
                    isSelected
                      ? 'border-primary bg-primary/10 shadow-lg shadow-primary/10 ring-1 ring-primary/30'
                      : 'border-border/70 bg-card/60 hover:border-border hover:bg-card/90'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className={`font-mono text-xs font-bold ${isSelected ? 'text-primary' : 'text-muted-foreground'}`}>
                      0{node.id}
                    </span>
                    <div className={`flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-tr ${node.color} text-white shadow-sm`}>
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                  </div>
                  <p className="text-xs font-bold text-foreground tracking-tight">{node.title}</p>
                  <p className="mt-1 text-2xs text-muted-foreground line-clamp-1">{node.subtitle}</p>

                  {/* Flow Arrow for desktop */}
                  {node.id < 6 && (
                    <div className="hidden lg:block absolute -right-2 top-1/2 -translate-y-1/2 z-20 pointer-events-none text-muted-foreground/40">
                      <ChevronRight className="h-4 w-4" />
                    </div>
                  )}
                </button>
              )
            })}
          </div>

          {/* Expanded Detail Panel for Selected Stage */}
          <div className="mt-8 rounded-2xl border border-border/80 bg-card/90 p-6 sm:p-8 backdrop-blur-xl shadow-xl">
            {(() => {
              const current = workflowNodes.find((n) => n.id === activeNode) || workflowNodes[0]
              const Icon = current.icon

              return (
                <div className="grid gap-6 lg:grid-cols-12 items-center">
                  <div className="lg:col-span-8 space-y-3">
                    <div className="flex items-center gap-3">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr ${current.color} text-white shadow-md`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="font-mono text-2xs font-semibold text-primary uppercase">Stage 0{current.id} of 06</span>
                        <h3 className="text-lg sm:text-xl font-bold text-foreground">{current.title} · {current.subtitle}</h3>
                      </div>
                    </div>
                    <p className="text-sm sm:text-base leading-relaxed text-muted-foreground pt-1">
                      {current.description}
                    </p>
                    <div className="rounded-lg border border-border/80 bg-muted/30 p-3 font-mono text-xs text-foreground">
                      <span className="text-primary font-bold">Architecture Contract: </span>
                      <span className="text-muted-foreground">{current.technicalDetails}</span>
                    </div>
                  </div>

                  <div className="lg:col-span-4 flex flex-col items-center justify-center p-4 rounded-xl border border-border/60 bg-background/60 text-center">
                    <CheckCircle2 className="h-8 w-8 text-emerald-400 mb-2" />
                    <p className="text-xs font-semibold text-foreground">Verified Human-in-the-Loop</p>
                    <p className="mt-1 text-2xs text-muted-foreground">
                      Engineers maintain full operational authority. AI suggestions provide citations and explicit evidence roots.
                    </p>
                  </div>
                </div>
              )
            })()}
          </div>
        </div>
      </div>
    </section>
  )
}
