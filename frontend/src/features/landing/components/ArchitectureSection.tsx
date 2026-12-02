import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  CheckCircle2, Lock, Network, ShieldCheck, Zap
} from 'lucide-react'

interface ArchNode {
  id: string
  name: string
  role: string
  layer: 'client' | 'backend' | 'storage' | 'ai' | 'observability'
  techStack: string
  keyResponsibilities: string[]
  isolation: string
  apiContract: string
}

const architectureNodes: ArchNode[] = [
  {
    id: 'frontend',
    name: 'React Enterprise Client',
    role: 'Responsive Single-Page Application',
    layer: 'client',
    techStack: 'React 18, TypeScript, Vite, Tailwind CSS, Radix UI, TanStack Query, Framer Motion',
    keyResponsibilities: [
      'Role-aware route navigation and client-side guards',
      'Optimistic updates and TanStack query cache',
      'Evidence-backed AI Workspace and interactive case analysis',
      'Tenant-scoped global search with Ctrl+K shortcut',
    ],
    isolation: 'JWT session tokens stored in secure client storage; no sensitive API keys client-side.',
    apiContract: 'REST calls over TLS with Bearer JWT tokens',
  },
  {
    id: 'fastapi',
    name: 'FastAPI Modular Monolith',
    role: 'Central Application Engine & Tenant Boundary',
    layer: 'backend',
    techStack: 'FastAPI, Python 3.14, Pydantic v2, SQLAlchemy 2.0 Async, Alembic',
    keyResponsibilities: [
      'Strict organization-scoped tenancy checks on every service method',
      'Authentication, RBAC roles, and customer-safe response serialization',
      'Case lifecycle orchestration, comment threads, and SLA tracking',
      'Background document extraction, chunking, and indexing pipeline',
    ],
    isolation: 'Multi-tenant repository pattern requiring non-null organization_id parameter.',
    apiContract: '/api/v1 prefix with typed OpenAPI documentation',
  },
  {
    id: 'postgres',
    name: 'PostgreSQL 16',
    role: 'Transactional System of Record',
    layer: 'storage',
    techStack: 'PostgreSQL 16 with B-Tree indices and Alembic migrations',
    keyResponsibilities: [
      'Cases, case comments, attachments, and event history',
      'Curated knowledge articles with draft & publication workflows',
      'Organizational Memory items, issue patterns, and root-cause relations',
      'Tenant organizations, user memberships, and immutable audit logs',
    ],
    isolation: 'Composite indexes beginning with organization_id; cross-tenant joins strictly prevented.',
    apiContract: 'SQLAlchemy ORM with connection pooling',
  },
  {
    id: 'qdrant',
    name: 'Qdrant Vector Engine',
    role: 'Semantic Similarity & Neural Index',
    layer: 'storage',
    techStack: 'Qdrant Vector Database with HNSW cosine distance indices',
    keyResponsibilities: [
      'High-dimensional vector storage for historical resolved cases',
      'Extracted document chunks from uploaded PDFs, DOCXs, and MD files',
      'Sub-millisecond approximate nearest neighbor semantic search',
      'Rebuildable derived projection from PostgreSQL truth',
    ],
    isolation: 'Mandatory payload filter containing organization_id on every vector query.',
    apiContract: 'gRPC / HTTP REST vector query interface',
  },
  {
    id: 'ai-pipeline',
    name: 'Embedding & LLM Inference',
    role: 'Provider-Backed Neural Pipeline',
    layer: 'ai',
    techStack: 'Gemini Dense Embeddings + Groq Llama 3.3 Inference',
    keyResponsibilities: [
      'Document chunk vectorization with Gemini embedding model',
      'Ultra-fast causal analysis and root cause discovery via Groq',
      'Grounded resolution synthesis strictly citing retrieved evidence',
      'Graceful fallback message when providers are not configured',
    ],
    isolation: 'Server-side API keys; only retrieved excerpt snippets are sent to external providers.',
    apiContract: 'Async provider interface with streaming error boundaries',
  },
  {
    id: 'observability',
    name: 'Evaluation & Audit Engine',
    role: 'Feedback & System Governance',
    layer: 'observability',
    techStack: 'Tenant Audit Logs, Interaction Rating Telemetry, AI Config Reporting',
    keyResponsibilities: [
      'Immutable audit logging of every high-impact configuration change',
      'Human-in-the-loop rating (helpful / not helpful) on AI answers',
      'Transparent AI governance reporting available in Admin console',
      'Zero unauthorized model fine-tuning with enterprise customer data',
    ],
    isolation: 'Tenant-filtered audit telemetry viewable only by designated tenant administrators.',
    apiContract: '/api/v1/admin/audit & /api/v1/ai/feedback',
  },
]

export function ArchitectureSection() {
  const [activeNode, setActiveNode] = useState<ArchNode>(architectureNodes[0])

  return (
    <section id="architecture" className="marketing-container marketing-section" aria-labelledby="architecture-heading">
      <div className="max-w-3xl">
        <span className="marketing-eyebrow">Enterprise Topology</span>
        <h2 id="architecture-heading" className="marketing-heading">
          Engineered for strict tenant isolation and verifiable intelligence.
        </h2>
        <p className="mt-4 text-base sm:text-lg text-muted-foreground">
          CaseMind operates as a clean modular monolith. PostgreSQL remains the authoritative source of truth, Qdrant provides derived semantic vector acceleration, and server-side provider adapters safeguard private credentials.
        </p>
      </div>

      {/* Interactive Topology Visual Grid */}
      <div className="mt-14 grid gap-8 lg:grid-cols-12 items-start">
        {/* Node Topology Diagram (Left 7 Cols) */}
        <div className="lg:col-span-7 rounded-2xl border border-border/80 bg-card/85 p-6 sm:p-8 backdrop-blur-xl shadow-xl">
          <div className="flex items-center justify-between border-b border-border/60 pb-4 mb-6">
            <span className="font-mono text-2xs uppercase tracking-wider text-muted-foreground flex items-center gap-2">
              <Network className="h-4 w-4 text-primary" /> System Topology Explorer
            </span>
            <span className="rounded bg-emerald-500/10 text-emerald-400 font-mono text-2xs px-2 py-0.5 font-bold">
              Production Tested
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {architectureNodes.map((node) => {
              const isSelected = activeNode.id === node.id
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setActiveNode(node)}
                  className={`text-left rounded-xl p-4 border transition-all duration-200 ${
                    isSelected
                      ? 'border-primary bg-primary/10 shadow-md shadow-primary/15 ring-1 ring-primary/30'
                      : 'border-border/70 bg-card/60 hover:border-border hover:bg-card/90'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-2xs font-bold uppercase text-primary">
                      {node.layer}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  </div>
                  <h4 className="text-sm font-bold text-foreground">{node.name}</h4>
                  <p className="mt-1 text-2xs text-muted-foreground line-clamp-1">{node.role}</p>
                </button>
              )
            })}
          </div>

          {/* Connection Data Flow Summary Bar */}
          <div className="mt-6 pt-5 border-t border-border/60 flex flex-wrap items-center justify-between gap-4 text-2xs font-mono text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" />
              Tenant ID enforced on all queries
            </span>
            <span className="flex items-center gap-1.5">
              <Zap className="h-3.5 w-3.5 text-yellow-400" />
              Gemini Embeddings + Groq Llama 3.3
            </span>
          </div>
        </div>

        {/* Node Deep Dive Inspector Panel (Right 5 Cols) */}
        <div className="lg:col-span-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeNode.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="rounded-2xl border border-primary/30 bg-card/95 p-6 sm:p-7 backdrop-blur-xl shadow-xl space-y-5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-2xs font-bold text-primary uppercase px-2 py-0.5 rounded bg-primary/15">
                    {activeNode.layer} Layer
                  </span>
                  <span className="text-2xs font-mono text-muted-foreground">ID: {activeNode.id}</span>
                </div>
                <h3 className="mt-2 text-lg font-bold text-foreground">{activeNode.name}</h3>
                <p className="text-xs text-muted-foreground font-mono mt-0.5">{activeNode.techStack}</p>
              </div>

              <div>
                <p className="font-mono text-2xs uppercase tracking-wider text-foreground font-semibold mb-2">
                  System Responsibilities
                </p>
                <ul className="space-y-1.5 text-xs text-muted-foreground">
                  {activeNode.keyResponsibilities.map((resp) => (
                    <li key={resp} className="flex items-start gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-border/80 bg-background/80 p-3.5 space-y-2 text-2xs">
                <div>
                  <span className="font-mono font-bold text-cyan-400 flex items-center gap-1">
                    <Lock className="h-3 w-3" /> Security & Tenancy Boundary:
                  </span>
                  <p className="mt-1 text-muted-foreground leading-relaxed">{activeNode.isolation}</p>
                </div>
                <div className="pt-2 border-t border-border/60">
                  <span className="font-mono font-bold text-primary">Protocol & Interface:</span>
                  <p className="mt-0.5 text-muted-foreground font-mono">{activeNode.apiContract}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
