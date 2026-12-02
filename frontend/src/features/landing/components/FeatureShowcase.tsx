import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  CheckCircle2, ChevronRight, FileCode, Search, Sparkles
} from 'lucide-react'

interface Feature {
  id: string
  num: string
  title: string
  category: string
  description: string
  valueProp: string
  highlights: string[]
  visualType: 'code' | 'diagram' | 'audit' | 'pipeline' | 'memory' | 'search'
}

const features: Feature[] = [
  {
    id: 'ticket-analysis',
    num: '01',
    title: 'Intelligent Ticket Analysis',
    category: 'Ingestion & Triage',
    description: 'Deconstructs raw incident reports into structured symptoms, severity indicators, and affected service topologies within seconds.',
    valueProp: 'Zero manual categorization overhead and immediate severity prioritization.',
    highlights: ['Multi-turn intent extraction', 'Automated priority assignment', 'Tenant-isolated analysis pipeline'],
    visualType: 'code',
  },
  {
    id: 'root-cause',
    num: '02',
    title: 'Root-Cause Discovery',
    category: 'Causal Inference',
    description: 'Hypothesizes root causes by correlating error stack traces, configuration changes, and historical failure signatures.',
    valueProp: 'Moves teams from symptom mitigation to permanent architectural remediation.',
    highlights: ['Correlates configuration drifts', 'Known failure pattern matching', 'Identifies contributing environmental factors'],
    visualType: 'diagram',
  },
  {
    id: 'historical-retrieval',
    num: '03',
    title: 'Historical Case Retrieval',
    category: 'Case Similarity',
    description: 'Dense vector similarity scanning across tenant archives finds identical previous incidents even when described in completely different language.',
    valueProp: 'Unlocks thousands of hours of prior engineering effort.',
    highlights: ['Qdrant vector engine indexing', 'Cross-linguistic semantic matching', 'Relevance percentage indicators'],
    visualType: 'search',
  },
  {
    id: 'rag-knowledge',
    num: '04',
    title: 'RAG-Powered Knowledge Retrieval',
    category: 'Knowledge Ingestion',
    description: 'Extracts, chunks, embeds, and indexes PDF, DOCX, Markdown, and TXT operational documents with tenant-scoped isolation.',
    valueProp: 'Single source of truth unifying tribal runbooks, architecture docs, and release notes.',
    highlights: ['Gemini dense embeddings', 'Transparent chunking & indexing states', 'Direct file section citations'],
    visualType: 'pipeline',
  },
  {
    id: 'ai-recommendations',
    num: '05',
    title: 'AI Resolution Recommendations',
    category: 'Synthesis Engine',
    description: 'Synthesizes step-by-step remediation plans backed by verified historical citations and reviewed knowledge runbooks.',
    valueProp: 'Accelerates mean-time-to-repair without speculative or hallucinated answers.',
    highlights: ['Groq-accelerated inference', 'Strict evidence-grounded generation', 'Explicit disclaimer when evidence is sparse'],
    visualType: 'code',
  },
  {
    id: 'org-memory',
    num: '06',
    title: 'Organizational Memory',
    category: 'Knowledge Lifecycle',
    description: 'A purpose-built persistence engine linking issue patterns, root causes, validated resolutions, and supporting evidence.',
    valueProp: 'Preserves institutional intelligence so solutions never leave when engineers do.',
    highlights: ['Draft to verified review workflow', 'Traceable citation linkages', 'Multi-tenant scoped access'],
    visualType: 'memory',
  },
  {
    id: 'feedback-loop',
    num: '07',
    title: 'Feedback & Continuous Improvement',
    category: 'Quality Governance',
    description: 'Captures engineer feedback on AI accuracy, helpfulness, and source relevance to optimize retrieval quality continuously.',
    valueProp: 'System becomes smarter and more aligned with team workflows with every solved case.',
    highlights: ['Binary helpful/unhelpful rating telemetry', 'Interaction audit trails', 'No unauthorized model retraining'],
    visualType: 'audit',
  },
  {
    id: 'observability',
    num: '08',
    title: 'Evaluation & System Observability',
    category: 'Enterprise Control',
    description: 'Complete operational visibility into model latencies, token consumption, retrieval hit rates, and tenant audit events.',
    valueProp: 'Total transparency for security, compliance, and engineering leaders.',
    highlights: ['Immutable audit logging', 'Truthful AI configuration reporting', 'Strict role-based access control'],
    visualType: 'audit',
  },
]

export function FeatureShowcase() {
  const [selectedFeature, setSelectedFeature] = useState<Feature>(features[0])

  return (
    <section id="features" className="marketing-container marketing-section" aria-labelledby="features-heading">
      <div className="text-center max-w-3xl mx-auto">
        <span className="marketing-eyebrow">Enterprise Capabilities</span>
        <h2 id="features-heading" className="marketing-heading">
          Built for teams where accuracy is non-negotiable.
        </h2>
        <p className="mt-4 text-base sm:text-lg text-muted-foreground">
          Eight integrated intelligence pillars connecting cases, documents, root causes, and human verification into one unified platform.
        </p>
      </div>

      {/* Interactive Feature Explorer */}
      <div className="mt-14 grid gap-8 lg:grid-cols-12 items-start">
        {/* Navigation Column (List of 8 features) */}
        <div className="lg:col-span-5 space-y-2">
          {features.map((feature) => {
            const isSelected = selectedFeature.id === feature.id
            return (
              <button
                key={feature.id}
                type="button"
                onClick={() => setSelectedFeature(feature)}
                className={`w-full text-left rounded-xl p-3.5 sm:p-4 transition-all duration-200 border flex items-center justify-between ${
                  isSelected
                    ? 'border-primary/80 bg-primary/10 shadow-md shadow-primary/10 text-foreground ring-1 ring-primary/20 glass neon-glow'
                    : 'border-border/60 bg-card/60 hover:bg-card/90 hover:border-border text-muted-foreground hover:text-foreground glass neon-glow'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`font-mono text-xs font-bold ${isSelected ? 'text-primary' : 'text-muted-foreground/60'}`}>
                    {feature.num}
                  </span>
                  <div>
                    <p className="text-xs sm:text-sm font-semibold tracking-tight">{feature.title}</p>
                    <p className="text-2xs font-mono text-muted-foreground/80">{feature.category}</p>
                  </div>
                </div>
                <ChevronRight className={`h-4 w-4 transition-transform ${isSelected ? 'text-primary translate-x-1' : 'opacity-40'}`} />
              </button>
            )
          })}
        </div>

        {/* Feature Display & Interactive Simulator Panel */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedFeature.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl border border-border/80 bg-card/90 p-6 sm:p-8 backdrop-blur-xl shadow-xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-border/60 pb-5">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-2xs font-bold text-primary px-2 py-0.5 rounded bg-primary/15">
                      FEATURE {selectedFeature.num}
                    </span>
                    <span className="font-mono text-2xs text-muted-foreground uppercase tracking-wider">
                      {selectedFeature.category}
                    </span>
                  </div>
                  <h3 className="mt-2 text-xl font-bold text-foreground">{selectedFeature.title}</h3>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Sparkles className="h-5 w-5" />
                </div>
              </div>

              {/* Description & Value Proposition */}
              <div className="mt-5 space-y-3">
                <p className="text-sm leading-relaxed text-muted-foreground">{selectedFeature.description}</p>
                <div className="rounded-lg border border-primary/25 bg-primary/5 p-3 text-xs text-foreground font-medium">
                  <span className="text-primary font-bold">Enterprise Impact: </span>
                  {selectedFeature.valueProp}
                </div>
              </div>

              {/* Highlights Check List */}
              <div className="mt-6 pt-5 border-t border-border/60">
                <p className="text-2xs font-mono uppercase tracking-wider text-muted-foreground mb-3">Key Technical Hallmarks</p>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {selectedFeature.highlights.map((highlight) => (
                    <div key={highlight} className="flex items-center gap-2 text-xs text-foreground">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dynamic Simulated UI Feature Preview */}
              <div className="mt-7 rounded-xl border border-border/70 bg-background/80 p-4 font-mono text-xs">
                {selectedFeature.visualType === 'code' && (
                  <div className="space-y-1.5 text-2xs leading-relaxed">
                    <div className="flex items-center justify-between text-muted-foreground border-b border-border/50 pb-2 mb-2 font-sans">
                      <span className="flex items-center gap-1.5"><FileCode className="h-3.5 w-3.5 text-primary" /> telemetry_evaluation.json</span>
                      <span className="text-emerald-400 font-mono">STATUS: CONFIRMED</span>
                    </div>
                    <p className="text-primary">{`{`}</p>
                    <p className="pl-4 text-muted-foreground">"case_id": <span className="text-violet-400">"CAS-8821"</span>,</p>
                    <p className="pl-4 text-muted-foreground">"root_cause": <span className="text-cyan-400">"SAML Audience Mismatch post-rotation"</span>,</p>
                    <p className="pl-4 text-muted-foreground">"citations": [<span className="text-emerald-400">"DOC-102 (Runbook v4)"</span>, <span className="text-emerald-400">"MEM-482"</span>],</p>
                    <p className="pl-4 text-muted-foreground">"confidence_score": <span className="text-yellow-400">0.964</span></p>
                    <p className="text-primary">{`}`}</p>
                  </div>
                )}

                {selectedFeature.visualType === 'diagram' && (
                  <div className="space-y-3 font-sans">
                    <div className="text-2xs font-mono text-muted-foreground uppercase">Causal Correlation Graph</div>
                    <div className="grid grid-cols-3 gap-2 text-center text-2xs">
                      <div className="rounded-lg border border-destructive/40 bg-destructive/10 p-2">
                        <span className="block font-bold text-destructive">Anomaly</span>
                        <span className="text-muted-foreground">401 Auth Reject</span>
                      </div>
                      <div className="rounded-lg border border-primary/40 bg-primary/10 p-2">
                        <span className="block font-bold text-primary">Causal Anchor</span>
                        <span className="text-muted-foreground">Audience Claim</span>
                      </div>
                      <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-2">
                        <span className="block font-bold text-emerald-400">Remediation</span>
                        <span className="text-muted-foreground">EntityID Sync</span>
                      </div>
                    </div>
                  </div>
                )}

                {selectedFeature.visualType === 'search' && (
                  <div className="space-y-2 font-sans">
                    <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground">
                      <Search className="h-3.5 w-3.5 text-primary" />
                      <span>Embedding Query: "Audience mismatch in SSO token"</span>
                    </div>
                    <div className="rounded border border-primary/30 bg-primary/5 p-2.5 text-2xs flex justify-between items-center">
                      <div>
                        <span className="font-semibold text-foreground">CASE-3914: Okta token mismatch</span>
                        <p className="text-muted-foreground">Cosine similarity: 0.984 · Resolved 2026-04-12</p>
                      </div>
                      <span className="rounded bg-primary/20 text-primary px-2 py-0.5 font-mono text-2xs font-bold">Rank #1</span>
                    </div>
                  </div>
                )}

                {selectedFeature.visualType === 'pipeline' && (
                  <div className="space-y-2 font-sans">
                    <div className="text-2xs font-mono text-muted-foreground uppercase flex items-center justify-between">
                      <span>Ingestion Pipeline: enterprise_sso_v3.pdf</span>
                      <span className="text-cyan-400 font-bold">100% Indexed</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
                      <div className="bg-cyan-400 h-1.5 rounded-full w-full" />
                    </div>
                    <div className="flex justify-between text-2xs text-muted-foreground font-mono">
                      <span>Extracted: 24,100 chars</span>
                      <span>Chunks: 18</span>
                      <span>Vectors: Qdrant / tenant-1</span>
                    </div>
                  </div>
                )}

                {selectedFeature.visualType === 'memory' && (
                  <div className="space-y-2 font-sans">
                    <div className="flex items-center justify-between text-2xs font-mono border-b border-border/50 pb-1.5">
                      <span className="text-primary font-bold">MEM-092 · VERIFIED STATE</span>
                      <span className="text-muted-foreground">Curated by Support Lead</span>
                    </div>
                    <p className="text-xs text-foreground font-medium">Identity Provider Audience Alignment</p>
                    <p className="text-2xs text-muted-foreground">Linked with 3 previous customer tickets and 1 curated knowledge article.</p>
                  </div>
                )}

                {selectedFeature.visualType === 'audit' && (
                  <div className="space-y-2 font-sans">
                    <div className="flex items-center justify-between text-2xs font-mono">
                      <span className="text-muted-foreground">AUDIT LOG TELEMETRY</span>
                      <span className="text-emerald-400 font-mono">IMMUTABLE</span>
                    </div>
                    <div className="rounded border border-border/80 bg-card p-2 text-2xs space-y-1">
                      <div className="flex justify-between text-muted-foreground font-mono">
                        <span>2026-10-26T13:30:12Z</span>
                        <span className="text-primary">ai.query_executed</span>
                      </div>
                      <p className="text-foreground">Prompt evaluated with Groq Llama 3.3. Tenant isolation filter applied.</p>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
