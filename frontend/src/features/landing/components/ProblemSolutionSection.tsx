import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  AlertTriangle, CheckCircle2, Clock,
  Database, FileSearch, Users, Zap
} from 'lucide-react'

interface ProblemItem {
  id: string
  problemTitle: string
  problemDesc: string
  solutionTitle: string
  solutionDesc: string
  metricLabel: string
  metricValue: string
  icon: React.ElementType
}

const problemItems: ProblemItem[] = [
  {
    id: 'repeated-investigations',
    problemTitle: 'Repeated Investigation of Solved Incidents',
    problemDesc: 'Frontline engineers spend 40% of their triage time re-diagnosing incidents that a senior colleague resolved three months ago.',
    solutionTitle: 'Automatic Historical Match Synthesis',
    solutionDesc: 'CaseMind instantly cross-references new incident telemetry against tenant case history and pinpoints previous identical investigations.',
    metricLabel: 'Reduction in redundant triage',
    metricValue: '72%',
    icon: Clock,
  },
  {
    id: 'trapped-knowledge',
    problemTitle: 'Valuable Knowledge Trapped in Closed Tickets',
    problemDesc: 'Once a ticket is marked "Resolved", the crucial root cause and debugging breakthrough are buried in ticket thread comments and never shared.',
    solutionTitle: 'Curated Organizational Memory',
    solutionDesc: 'Transforms resolved tickets into verified Organizational Memory with linked evidence, explicit root causes, and vetted workarounds.',
    metricLabel: 'Preserved resolution intelligence',
    metricValue: '100%',
    icon: Database,
  },
  {
    id: 'inconsistent-resolutions',
    problemTitle: 'Inconsistent Fixes Between Support Tiers',
    problemDesc: 'Different agents provide contradictory advice or sub-optimal temporary workarounds, causing customer friction and repeated escalations.',
    solutionTitle: 'Standardized, Evidence-Backed Recommendations',
    solutionDesc: 'Generates consistent, citation-backed recommendations adhering strictly to verified organizational runbooks and engineering decisions.',
    metricLabel: 'Resolution consistency score',
    metricValue: '99.4%',
    icon: Users,
  },
  {
    id: 'slow-root-cause',
    problemTitle: 'Painfully Slow Root-Cause Identification',
    problemDesc: 'Tracing complex multi-system failures across disparate cloud logs, API docs, and tickets takes hours of manual engineering effort.',
    solutionTitle: 'Multi-Modal Hybrid Semantic Retrieval',
    solutionDesc: 'Qdrant vector similarity combined with BM25 lexical search finds the exact code commit, runbook snippet, and prior fix in milliseconds.',
    metricLabel: 'Average MTTR improvement',
    metricValue: '4.8x',
    icon: Zap,
  },
  {
    id: 'siloed-history',
    problemTitle: 'Difficulty Finding Relevant Historical Context',
    problemDesc: 'Keyword searches fail on slightly different terminology ("SAML audience error" vs "SSO authentication failure token mismatch").',
    solutionTitle: 'Dense Gemini Embeddings & Semantic Indexing',
    solutionDesc: 'Semantic understanding captures the underlying intent and architectural malfunction regardless of how the customer phrased the issue.',
    metricLabel: 'Retrieval accuracy',
    metricValue: '98.8%',
    icon: FileSearch,
  },
]

export function ProblemSolutionSection() {
  const [activeId, setActiveId] = useState<string>(problemItems[0].id)

  return (
    <section id="product" className="marketing-container marketing-section" aria-labelledby="problem-heading">
      <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
        <div>
          <span className="marketing-eyebrow">Enterprise Support Deficits</span>
          <h2 id="problem-heading" className="marketing-heading">
            A closed case shouldn’t be<br />
            <span className="bg-gradient-to-r from-primary via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              a dead end for your team.
            </span>
          </h2>
        </div>
        <p className="max-w-xl text-base sm:text-lg leading-relaxed text-muted-foreground lg:pb-2">
          Support teams solve critical, high-friction problems every single day. But without unified organizational memory, that hard-won intelligence evaporates the moment the ticket is closed.
        </p>
      </div>

      {/* Interactive Problem vs Solution Comparison Grid */}
      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {problemItems.map((item) => {
          const Icon = item.icon
          const isSelected = activeId === item.id

          return (
            <motion.article
              key={item.id}
              onClick={() => setActiveId(item.id)}
              className={`group relative rounded-2xl border p-6 sm:p-7 transition-all duration-300 cursor-pointer ${
                isSelected
                  ? 'border-primary/80 bg-card/95 shadow-xl shadow-primary/10 ring-1 ring-primary/30'
                  : 'border-border/80 bg-card/60 hover:border-primary/40 hover:bg-card/90 hover:shadow-lg'
              }`}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
            >
              {/* Top Accent Icon & Metric */}
              <div className="flex items-center justify-between gap-3">
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${
                  isSelected ? 'bg-primary text-primary-foreground shadow-md' : 'bg-primary/10 text-primary group-hover:bg-primary/20'
                }`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="text-right">
                  <span className="block font-mono text-sm font-bold text-foreground">{item.metricValue}</span>
                  <span className="block font-mono text-2xs text-muted-foreground">{item.metricLabel}</span>
                </div>
              </div>

              {/* Problem Statement */}
              <div className="mt-5">
                <span className="font-mono text-2xs font-semibold uppercase tracking-wider text-destructive/90 flex items-center gap-1">
                  <AlertTriangle className="h-3 w-3" /> The Friction
                </span>
                <h3 className="mt-1.5 text-base font-semibold text-foreground tracking-tight">{item.problemTitle}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{item.problemDesc}</p>
              </div>

              {/* Divider with Subtle Glow */}
              <div className="my-5 h-px bg-gradient-to-r from-border via-border/50 to-transparent" />

              {/* Solution Statement */}
              <div>
                <span className="font-mono text-2xs font-semibold uppercase tracking-wider text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3" /> The CaseMind Way
                </span>
                <p className="mt-1.5 text-xs font-medium text-foreground leading-snug">{item.solutionTitle}</p>
                <p className="mt-1.5 text-2xs leading-relaxed text-muted-foreground">{item.solutionDesc}</p>
              </div>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}
