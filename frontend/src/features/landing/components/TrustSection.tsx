import { ShieldCheck, Lock, Key, FileCheck } from 'lucide-react'

export function TrustSection() {
  const trustPillars = [
    {
      title: 'Organization-Scoped Isolation',
      desc: 'Strict backend tenant checks restrict cases, vector embeddings, and organizational memory strictly within your organization boundary. Cross-tenant access is impossible by design.',
      icon: Lock,
    },
    {
      title: 'Review Before Reuse',
      desc: 'AI suggestions distinguish draft memory from verified knowledge. Internal investigation notes remain confidential, and human specialists maintain final approval authority.',
      icon: FileCheck,
    },
    {
      title: 'Server-Side Credential Protection',
      desc: 'All provider credentials (Groq, Gemini, Qdrant) reside exclusively on your private backend. Only sanitized, relevant context excerpts are transmitted during query execution.',
      icon: Key,
    },
    {
      title: 'Verifiable Provenance & Citations',
      desc: 'Every root-cause hypothesis and resolution recommendation points directly to cited source documents or historical case IDs. Hallucinated answers without supporting data are suppressed.',
      icon: ShieldCheck,
    },
  ]

  return (
    <section id="trust" className="marketing-container marketing-section" aria-labelledby="trust-heading">
      <div className="rounded-3xl border border-border/80 bg-gradient-to-b from-card/90 to-card/50 p-7 sm:p-12 lg:p-16 backdrop-blur-xl shadow-2xl relative overflow-hidden">
        {/* Ambient lighting behind card */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="grid gap-12 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <span className="marketing-eyebrow">
              <ShieldCheck className="h-3.5 w-3.5 text-primary" />
              Enterprise Governance
            </span>
            <h2 id="trust-heading" className="marketing-heading">
              Trust is a product responsibility, not an afterthought.
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground pt-1">
              Your support engineering data represents some of your most sensitive operational intelligence. CaseMind is architected to give your deployment owner complete sovereign control over data residency, model providers, and user permissions.
            </p>

            <div className="pt-4 border-t border-border/60">
              <div className="flex items-center gap-2 text-2xs font-mono text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span>Zero model retraining on customer data</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid gap-5 sm:grid-cols-2">
            {trustPillars.map((pillar) => {
              const Icon = pillar.icon
              return (
                <div key={pillar.title} className="rounded-2xl border border-border/70 bg-card/60 p-5 transition-all hover:border-primary/40">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary mb-3.5">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-sm font-bold text-foreground">{pillar.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{pillar.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
