import { useState, useEffect } from 'react'
import { useReducedMotion } from 'framer-motion'
import {
  Brain, Check, Database, FileText,
  GitBranch, Play, Pause, RotateCcw, Sparkles
} from 'lucide-react'

interface WorkflowStep {
  id: number
  title: string
  subtitle: string
  badge: string
}

const steps: WorkflowStep[] = [
  { id: 1, title: 'Incoming Ticket', subtitle: 'Ticket ingestion & classification', badge: 'Stage 1' },
  { id: 2, title: 'AI Analysis', subtitle: 'Syntactic & semantic triage', badge: 'Stage 2' },
  { id: 3, title: 'Historical Retrieval', subtitle: 'Qdrant vector similarity scan', badge: 'Stage 3' },
  { id: 4, title: 'Root-Cause Discovery', subtitle: 'Correlation with known defect signatures', badge: 'Stage 4' },
  { id: 5, title: 'Resolution Recommendation', subtitle: 'Synthesizing verified fix steps', badge: 'Stage 5' },
  { id: 6, title: 'Organizational Memory', subtitle: 'Capturing resolution for future cases', badge: 'Stage 6' },
]

export function InteractiveProductDemo() {
  const shouldReduceMotion = useReducedMotion()
  const [currentStep, setCurrentStep] = useState(1)
  const [isPlaying, setIsPlaying] = useState(false)
  const [activeView, setActiveView] = useState<'Case' | 'Answer' | 'Memory'>('Case')

  // Auto-play timer when enabled
  useEffect(() => {
    if (!isPlaying || shouldReduceMotion) return
    const timer = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= 6) return 1
        return prev + 1
      })
    }, 4500)
    return () => clearInterval(timer)
  }, [isPlaying, shouldReduceMotion])

  const handleStepSelect = (stepId: number) => {
    setCurrentStep(stepId)
    // Synchronize view mode appropriately for best experience
    if (stepId <= 2) setActiveView('Case')
    else if (stepId <= 5) setActiveView('Answer')
    else setActiveView('Memory')
  }

  const handleViewChange = (view: 'Case' | 'Answer' | 'Memory') => {
    setActiveView(view)
    if (view === 'Case') setCurrentStep(1)
    if (view === 'Answer') setCurrentStep(5)
    if (view === 'Memory') setCurrentStep(6)
  }

  return (
    <figure
      id="product-preview"
      className="relative mt-12 overflow-hidden rounded-2xl border border-border/80 bg-card/90 shadow-2xl backdrop-blur-xl glass neon-glow"
    >
      {/* Top Banner with Clear Labeling & Controls */}
      <figcaption className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 bg-secondary/50 px-5 py-3.5 text-xs">
        <div className="flex items-center gap-2 font-medium">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Brain className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="font-semibold text-foreground">Inside CaseMind · Enterprise Support Intelligence</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="rounded-full border border-border bg-muted/60 px-2.5 py-0.5 text-2xs font-mono text-muted-foreground">
            Illustrative product preview · sample content
          </span>
          <div className="flex items-center gap-1 border-l border-border pl-3">
            <button
              type="button"
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center gap-1 rounded px-2 py-1 text-2xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
              aria-label={isPlaying ? 'Pause simulation' : 'Play simulation'}
            >
              {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              <span>{isPlaying ? 'Pause' : 'Auto Play'}</span>
            </button>
            <button
              type="button"
              onClick={() => { setCurrentStep(1); setActiveView('Case'); }}
              className="flex items-center gap-1 rounded px-2 py-1 text-2xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
              aria-label="Replay simulation"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </figcaption>

      {/* 6-Step Workflow Progression Bar */}
      <div className="border-b border-border/60 bg-muted/20 px-4 py-2.5 overflow-x-auto scrollbar-none">
        <div className="flex items-center gap-2 min-w-max">
          {steps.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => handleStepSelect(s.id)}
              className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs transition-all ${
                currentStep === s.id
                  ? 'bg-primary text-primary-foreground font-semibold shadow-sm'
                  : currentStep > s.id
                  ? 'bg-primary/10 text-primary hover:bg-primary/20'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              <span className={`flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-mono ${
                currentStep === s.id ? 'bg-primary-foreground text-primary font-bold' : 'border border-current'
              }`}>
                {currentStep > s.id ? <Check className="h-2.5 w-2.5 stroke-[3]" /> : s.id}
              </span>
              <span>{s.title}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main 3-Column Studio Grid */}
      <div className="grid md:grid-cols-[190px_1fr] lg:grid-cols-[210px_1fr_290px]">
        {/* Left Column: Views & Flow */}
        <div className="border-b border-border/60 p-4 md:border-b-0 md:border-r">
          <p className="mb-3 hidden px-3 text-2xs font-mono uppercase tracking-wider text-muted-foreground md:block">
            Perspective
          </p>
          <div className="flex gap-1 md:flex-col" role="group" aria-label="Product preview views">
            {(['Case', 'Answer', 'Memory'] as const).map((view) => (
              <button
                key={view}
                type="button"
                onClick={() => handleViewChange(view)}
                aria-pressed={activeView === view}
                className={`flex-1 rounded-lg px-4 py-2.5 text-left text-sm transition-colors ${
                  activeView === view
                    ? 'bg-primary/15 font-semibold text-primary border border-primary/25'
                    : 'text-muted-foreground hover:bg-secondary'
                }`}
              >
                {view}
              </button>
            ))}
          </div>

          <div className="mt-8 hidden space-y-3 px-3 text-xs text-muted-foreground md:block">
            <div className="rounded-lg border border-border/60 bg-muted/30 p-2.5">
              <p className="font-mono text-2xs uppercase tracking-wider text-primary">Stage {currentStep} of 6</p>
              <p className="mt-1 font-medium text-foreground text-2xs">{steps[currentStep - 1]?.subtitle}</p>
            </div>
            <p className="text-2xs leading-relaxed text-muted-foreground">
              Trace real context from ingestion to verified memory.
            </p>
          </div>
        </div>

        {/* Center Column: Live Ticket & AI Analysis Screen */}
        <div className="min-w-0 p-6 sm:p-8" aria-live="polite">
          <div className="flex items-center justify-between gap-2 border-b border-border/50 pb-4 mb-5">
            <div>
              <p className="marketing-eyebrow">
                {activeView === 'Case' ? 'Case Investigation Flow' : activeView === 'Answer' ? 'Ask CaseMind Intelligence' : 'Organizational Memory Record'}
              </p>
              <h2 className="mt-2 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                Sign-in fails with 'invalid_audience' error after SSO rotation
              </h2>
            </div>
          </div>

          {/* View: Case */}
          {activeView === 'Case' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-full border border-border/80 bg-muted/50 px-3 py-1 font-mono text-2xs">
                  ID: CASE-8821
                </span>
                <span className="rounded-full bg-primary/15 px-3 py-1 font-mono text-2xs font-semibold text-primary">
                  Status: In Progress
                </span>
                <span className="rounded-full bg-destructive/15 px-3 py-1 font-mono text-2xs font-semibold text-destructive">
                  Severity: High
                </span>
                <span className="rounded-full border border-border px-3 py-1 font-mono text-2xs text-muted-foreground">
                  Category: Authentication & Security
                </span>
              </div>

              <div className="rounded-xl border border-border/80 bg-card p-4">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Customer Description</p>
                <p className="mt-2 text-sm leading-relaxed text-foreground">
                  Following the scheduled Okta certificate renewal at 02:00 UTC, users authenticating through Azure AD / Okta SAML are blocked with the error message:
                  <code className="mx-1 rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-primary">audience_mismatch_exception</code>.
                  Impacts 1,400 enterprise users across APAC and EMEA.
                </p>
              </div>

              <div className="rounded-xl border border-border/80 bg-muted/20 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-foreground">Internal Investigation Note</p>
                  <span className="font-mono text-2xs text-muted-foreground">Agent: Priya S. · 12m ago</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  Verified server logs show tokens contain audience URI <code className="font-mono text-2xs">https://app.casemind.internal/v2</code>, whereas server configuration was looking for the legacy <code className="font-mono text-2xs">api.casemind.internal</code>.
                </p>
              </div>

              {currentStep >= 2 && (
                <div className="rounded-xl border border-primary/30 bg-primary/5 p-4 animate-fade-in">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 font-mono text-xs font-semibold text-primary">
                      <Sparkles className="h-4 w-4" /> CaseMind Root-Cause Hypothesis
                    </span>
                    <span className="rounded bg-primary/20 px-2 py-0.5 font-mono text-2xs font-bold text-primary">
                      96% Confidence
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-foreground leading-relaxed">
                    Identity provider SAML descriptor audience claim does not match service provider EntityID. This occurs when SAML application credentials are recreated without updating the backend federation metadata.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* View: Answer (Required by test for 'Suggested next step') */}
          {activeView === 'Answer' && (
            <div className="space-y-4">
              <div className="rounded-xl border border-primary/30 bg-primary/5 p-5">
                <div className="flex items-center justify-between">
                  <p className="flex items-center gap-2 text-sm font-semibold text-primary">
                    <Sparkles size={16} className="text-primary" aria-hidden="true" />
                    Suggested next step
                  </p>
                  <span className="rounded-full bg-primary/20 px-2.5 py-0.5 font-mono text-2xs font-bold text-primary">
                    Verified Resolution Available
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-foreground">
                  Update the application audience setting to match the newly generated IDP entity descriptor. Both historical incident #3914 and the Enterprise SSO Runbook confirm that re-syncing the Audience URI resolves this immediately without restarting downstream services.
                </p>
                <div className="mt-4 rounded-lg border border-border/80 bg-background/80 p-3">
                  <p className="font-mono text-2xs font-semibold text-primary uppercase">Recommended Action Protocol</p>
                  <ol className="mt-2 space-y-1.5 text-xs text-muted-foreground list-decimal pl-4">
                    <li>Navigate to <strong className="text-foreground">Settings → Identity Providers → Azure AD</strong>.</li>
                    <li>Update the <code className="font-mono text-2xs bg-muted px-1 rounded">Audience URI</code> to match the IdP metadata XML.</li>
                    <li>Trigger the automated test login token check.</li>
                  </ol>
                </div>
                <p className="mt-4 text-xs leading-6 text-muted-foreground">
                  Illustrative answer. Check the source and your environment before applying a change.
                </p>
              </div>

              {/* Retrieved historical corroboration */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-border/70 bg-card p-3.5">
                  <div className="flex items-center justify-between text-2xs font-mono text-muted-foreground mb-1">
                    <span>Prior Incident #3914</span>
                    <span className="text-emerald-400 font-bold">Solved in 8m</span>
                  </div>
                  <p className="text-xs font-medium text-foreground">Okta token mismatch after credential roll</p>
                  <p className="mt-1 text-2xs text-muted-foreground">Solved by David K. on 2026-04-12.</p>
                </div>
                <div className="rounded-xl border border-border/70 bg-card p-3.5">
                  <div className="flex items-center justify-between text-2xs font-mono text-muted-foreground mb-1">
                    <span>Verified Memory #104</span>
                    <span className="text-primary font-bold">100% Citation</span>
                  </div>
                  <p className="text-xs font-medium text-foreground">Identity Federation Audience Alignment</p>
                  <p className="mt-1 text-2xs text-muted-foreground">Curated by Engineering Lead.</p>
                </div>
              </div>
            </div>
          )}

          {/* View: Memory */}
          {activeView === 'Memory' && (
            <div className="space-y-4 text-sm">
              <div className="rounded-xl border border-border/80 bg-card p-5">
                <div className="flex items-center justify-between border-b border-border/60 pb-3">
                  <div className="flex items-center gap-2">
                    <Database className="h-4 w-4 text-primary" />
                    <span className="font-semibold text-foreground">Organizational Memory #MEM-482</span>
                  </div>
                  <span className="inline-flex rounded-full bg-emerald-500/10 px-3 py-1 font-mono text-2xs font-semibold text-emerald-400">
                    Verified Resolution · Ready for Reuse
                  </span>
                </div>
                <dl className="mt-4 grid gap-3">
                  <div>
                    <dt className="text-2xs font-mono font-semibold uppercase text-primary">Issue Pattern</dt>
                    <dd className="mt-1 text-xs text-muted-foreground">SAML token audience mismatch following certificate or federation renewal.</dd>
                  </div>
                  <div>
                    <dt className="text-2xs font-mono font-semibold uppercase text-primary">Root Cause</dt>
                    <dd className="mt-1 text-xs text-muted-foreground">Identity provider generated new Audience Entity ID that was not propagated to CaseMind auth configuration.</dd>
                  </div>
                  <div>
                    <dt className="text-2xs font-mono font-semibold uppercase text-primary">Standard Resolution</dt>
                    <dd className="mt-1 text-xs text-muted-foreground">Update the audience descriptor field in tenant settings; verify with test token assertion.</dd>
                  </div>
                </dl>
              </div>

              <p className="text-xs leading-relaxed text-muted-foreground">
                When this ticket is closed, CaseMind prompts the team to confirm whether this resolution should enrich Organizational Memory, permanently expanding team intelligence for future engineers.
              </p>
            </div>
          )}
        </div>

        {/* Right Column: Evidence & Source Inspection */}
        <aside className="border-t border-border/60 bg-secondary/30 p-5 md:col-span-2 lg:col-span-1 lg:border-l lg:border-t-0" aria-label="Example supporting sources">
          <p className="text-2xs font-mono font-semibold uppercase tracking-wider text-muted-foreground">
            Linked Supporting Evidence
          </p>
          <div className="mt-4 space-y-3">
            {[
              {
                type: 'Historical Case',
                title: 'Audience mismatch after configuration update',
                tag: '98% relevance',
                icon: GitBranch,
                color: 'text-violet-400',
              },
              {
                type: 'Knowledge Runbook',
                title: 'Sign-in configuration & SSO checklist v3',
                tag: 'Official Doc',
                icon: FileText,
                color: 'text-cyan-400',
              },
              {
                type: 'Verified Memory',
                title: 'Resolution steps for IdP certificate change',
                tag: 'Reviewed Fix',
                icon: Database,
                color: 'text-emerald-400',
              },
            ].map(({ type, title, tag, icon: Icon, color }) => (
              <div key={title} className="rounded-xl border border-border/70 bg-card p-3.5 transition-all hover:border-primary/40">
                <div className="flex items-center justify-between gap-2">
                  <span className={`inline-flex items-center gap-1.5 font-mono text-2xs ${color}`}>
                    <Icon className="h-3.5 w-3.5" /> {type}
                  </span>
                  <span className="font-mono text-2xs text-muted-foreground">{tag}</span>
                </div>
                <p className="mt-2 text-xs font-medium text-foreground leading-snug">{title}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-lg border border-border/60 bg-muted/20 p-3 text-2xs text-muted-foreground">
            <p className="font-semibold text-foreground">Zero Hallucination Guarantee</p>
            <p className="mt-1">
              CaseMind only generates recommendations backed by verifiable records in your tenant repository.
            </p>
          </div>
        </aside>
      </div>
    </figure>
  )
}
