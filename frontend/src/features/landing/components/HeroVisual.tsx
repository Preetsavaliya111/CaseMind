import { useState, useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Brain, Cpu, Database, FileText, CheckCircle2, ShieldCheck, Sparkles, Layers } from 'lucide-react'

export function HeroVisual() {
  const shouldReduceMotion = useReducedMotion()
  const [activeStep, setActiveStep] = useState(0)

  // Step progression highlighting different parts of the neural network
  useEffect(() => {
    if (shouldReduceMotion) return
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4)
    }, 3200)
    return () => clearInterval(interval)
  }, [shouldReduceMotion])

  return (
    <div className="relative mx-auto w-full max-w-5xl select-none" aria-label="Interactive support intelligence architecture simulation">
      {/* Background glow meshes */}
      <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-3/4 h-72 bg-gradient-to-b from-primary/20 via-violet-500/10 to-transparent blur-3xl pointer-events-none -z-10" />

      {/* Main Container */}
      <div className="relative rounded-2xl border border-border/80 bg-card/75 p-4 sm:p-7 backdrop-blur-xl shadow-2xl shadow-primary/10 overflow-hidden">
        {/* Top Header Bar */}
        <div className="flex items-center justify-between border-b border-border/60 pb-4 mb-6">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-mono text-xs font-semibold tracking-wider uppercase text-muted-foreground">Neural Intelligence Engine</span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-2xs font-mono text-muted-foreground">
            <span className="flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-cyan-400" /> Tenant-Isolated</span>
            <span className="flex items-center gap-1.5"><Cpu className="h-3.5 w-3.5 text-violet-400" /> Qdrant Vector + Groq</span>
            <span className="rounded bg-primary/10 text-primary px-2 py-0.5 border border-primary/20">Latency 18ms</span>
          </div>
        </div>

        {/* Neural Network Nodes & Cards Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 relative items-center min-h-[380px]">
          {/* Node 1: Incoming Support Ticket */}
          <motion.div
            className={`lg:col-span-4 rounded-xl border p-4 transition-all duration-500 relative z-10 ${
              activeStep === 0
                ? 'border-primary bg-primary/10 shadow-lg shadow-primary/20 scale-[1.02]'
                : 'border-border/70 bg-card/90'
            }`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-destructive/15 px-2 py-0.5 font-mono text-2xs font-semibold text-destructive">
                CASE-4091 · CRITICAL
              </span>
              <span className="text-2xs text-muted-foreground font-mono">0.4s ago</span>
            </div>
            <h4 className="text-xs font-semibold text-foreground leading-snug">SSO Login Mismatch: 'invalid_audience' claim</h4>
            <p className="mt-1 text-2xs text-muted-foreground line-clamp-2">Enterprise client cannot log in after identity provider certificates were rotated.</p>

            <div className="mt-3 pt-2.5 border-t border-border/50 flex items-center justify-between text-2xs text-muted-foreground">
              <span className="flex items-center gap-1"><Layers className="h-3 w-3 text-primary" /> Auth & Security</span>
              <span className={`font-mono transition-colors ${activeStep === 0 ? 'text-primary font-bold' : ''}`}>
                {activeStep === 0 ? 'Analyzing telemetry…' : 'Classified'}
              </span>
            </div>
          </motion.div>

          {/* Center: CaseMind Core Brain & Vector Matching Engine */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center relative py-4 lg:py-0">
            {/* Pulsing Concentric Rings */}
            <div className="relative flex items-center justify-center">
              <div className="absolute w-36 h-36 rounded-full border border-primary/30 animate-ping opacity-25 pointer-events-none" />
              <div className="absolute w-28 h-28 rounded-full border border-violet-500/40 animate-pulse pointer-events-none" />
              <div className="relative z-20 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-tr from-primary via-indigo-600 to-violet-500 text-white shadow-xl shadow-primary/30">
                <Brain className="h-10 w-10 animate-pulse" />
              </div>
            </div>

            <div className="mt-4 text-center">
              <p className="font-display font-bold text-xs uppercase tracking-widest text-foreground">CaseMind Core</p>
              <div className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/50 px-2.5 py-0.5 text-2xs font-mono text-muted-foreground">
                <Sparkles className="h-2.5 w-2.5 text-primary" />
                Hybrid Search & Synthesis
              </div>
            </div>
          </div>

          {/* Node 2 & 3: Retrieved Evidence & Recommendation */}
          <div className="lg:col-span-4 space-y-3 relative z-10">
            {/* Retrieved Historical Case */}
            <motion.div
              className={`rounded-xl border p-3.5 transition-all duration-500 ${
                activeStep === 1 || activeStep === 2
                  ? 'border-violet-500/80 bg-violet-500/10 shadow-md shadow-violet-500/10 scale-[1.02]'
                  : 'border-border/70 bg-card/90'
              }`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1 text-2xs font-mono font-medium text-violet-400">
                  <Database className="h-3 w-3" /> Prior Case #2847
                </span>
                <span className="rounded bg-violet-500/20 text-violet-300 px-1.5 py-0.5 font-mono text-2xs font-bold">
                  98.4% Match
                </span>
              </div>
              <p className="text-xs font-medium text-foreground">Audience mismatch post-Okta federation update</p>
              <p className="text-2xs text-muted-foreground mt-1">Resolution: Realigned client ID in SAML entity descriptor.</p>
            </motion.div>

            {/* Curated Knowledge Document */}
            <motion.div
              className={`rounded-xl border p-3.5 transition-all duration-500 ${
                activeStep === 2
                  ? 'border-cyan-500/80 bg-cyan-500/10 shadow-md shadow-cyan-500/10 scale-[1.02]'
                  : 'border-border/70 bg-card/90'
              }`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1 text-2xs font-mono font-medium text-cyan-400">
                  <FileText className="h-3 w-3" /> Verified Runbook
                </span>
                <span className="rounded bg-cyan-500/20 text-cyan-300 px-1.5 py-0.5 font-mono text-2xs font-bold">
                  Curated Doc
                </span>
              </div>
              <p className="text-xs font-medium text-foreground">Enterprise SSO Configuration & Rollback Guide</p>
              <p className="text-2xs text-muted-foreground mt-1">Section 4.2: Fixing mismatched audience claims.</p>
            </motion.div>

            {/* AI Synthesized Resolution */}
            <motion.div
              className={`rounded-xl border p-3.5 transition-all duration-500 ${
                activeStep === 3
                  ? 'border-emerald-500/80 bg-emerald-500/10 shadow-md shadow-emerald-500/15 scale-[1.02]'
                  : 'border-border/70 bg-card/90'
              }`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1 text-2xs font-mono font-semibold text-emerald-400">
                  <CheckCircle2 className="h-3 w-3" /> Recommended Resolution
                </span>
                <span className="rounded bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 font-mono text-2xs font-bold">
                  High Confidence
                </span>
              </div>
              <p className="text-xs font-semibold text-foreground">Update auth audience parameter in tenant settings</p>
              <p className="text-2xs text-muted-foreground mt-1">Apply configuration fix and run automated health verification.</p>
            </motion.div>
          </div>
        </div>

        {/* Bottom Interactive Workflow Stepper Bar */}
        <div className="mt-6 pt-4 border-t border-border/60 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto py-1">
            {[
              '1. Ticket Ingestion',
              '2. Qdrant Vector Retrieval',
              '3. Multi-Source Evidence Link',
              '4. Verified Resolution',
            ].map((stepLabel, idx) => (
              <button
                key={stepLabel}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-2xs font-mono transition-all ${
                  activeStep === idx
                    ? 'bg-primary text-primary-foreground font-bold shadow-sm'
                    : 'bg-muted/40 text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                <span>{stepLabel}</span>
              </button>
            ))}
          </div>

          <div className="text-2xs font-mono text-muted-foreground flex items-center gap-1.5">
            <span>Replay Loop Active</span>
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-ping" />
          </div>
        </div>
      </div>
    </div>
  )
}
