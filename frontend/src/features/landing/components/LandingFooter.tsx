import { Link } from 'react-router-dom'
import { ArrowRight, Brain } from 'lucide-react'
import { useAuth } from '@/app/providers'
import { Button } from '@/components/ui'

export function LandingFooter() {
  const { isAuthenticated, isLoading } = useAuth()
  const destination = isAuthenticated ? '/dashboard' : '/register'
  const action = isAuthenticated ? 'Open workspace' : 'Create your workspace'

  const renderCta = (className = '') =>
    isLoading ? (
      <Button className={className} disabled>
        Loading workspace…
      </Button>
    ) : (
      <Button className={className} asChild>
        <Link to={destination}>
          {action}
          <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
        </Link>
      </Button>
    )

  return (
    <>
      {/* Final Cinematic Call to Action Section */}
      <section className="marketing-container pb-20 pt-10" aria-labelledby="cta-heading">
        <div className="relative overflow-hidden rounded-3xl border border-primary/40 bg-gradient-to-b from-primary/15 via-card/90 to-card p-8 sm:p-16 lg:p-20 text-center backdrop-blur-xl shadow-2xl">
          {/* Ambient lighting spheres */}
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-3/4 h-64 bg-primary/25 rounded-full blur-3xl pointer-events-none -z-10" />

          <span className="marketing-eyebrow justify-center">
            Stop Repeating Past Investigations
          </span>
          <h2
            id="cta-heading"
            className="mx-auto mt-6 max-w-3xl text-balance font-display text-3xl font-extrabold tracking-[-0.04em] sm:text-5xl lg:text-6xl text-foreground"
          >
            Turn Every Resolved Case Into{' '}
            <span className="bg-gradient-to-r from-primary via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              Future Intelligence.
            </span>
          </h2>
          <p className="mx-auto mb-10 mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-muted-foreground">
            Equip your support and engineering teams with verified citations, automated root cause discovery, and institutional memory.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {renderCta('h-13 px-8 text-base font-semibold shadow-xl shadow-primary/25')}
          </div>
          <p className="mt-4 text-xs font-mono text-muted-foreground">
            Isolated tenant boundary · Server-side provider keys · Zero data fine-tuning
          </p>
        </div>
      </section>

      {/* Enterprise Footer */}
      <footer className="border-t border-border/70 bg-card/40">
        <div className="marketing-container flex flex-col justify-between gap-8 py-12 sm:flex-row">
          <div className="space-y-3">
            <Link to="/" className="flex items-center gap-2.5 font-display font-bold tracking-tight text-foreground" aria-label="CaseMind home">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
                <Brain className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-base tracking-[0.08em] font-extrabold uppercase">CaseMind</span>
            </Link>
            <p className="max-w-sm text-xs leading-relaxed text-muted-foreground">
              Support intelligence that stays with your team. Uncover root causes, recommend verified fixes, and turn every case into lasting organizational memory.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-xs font-mono uppercase tracking-wider text-muted-foreground">
            <a href="#product" className="hover:text-foreground">Product</a>
            <a href="#features" className="hover:text-foreground">Features</a>
            <a href="#how-it-works" className="hover:text-foreground">Workflow</a>
            <a href="#architecture" className="hover:text-foreground">Architecture</a>
            <a href="#trust" className="hover:text-foreground">Trust & Data</a>
            <a href="#faq" className="hover:text-foreground">FAQ</a>
            {!isAuthenticated && <Link to="/login" className="hover:text-foreground">Sign In</Link>}
            <Link to={destination} className="text-primary hover:text-primary/80 font-bold">{action}</Link>
          </nav>
        </div>

        <div className="marketing-container border-t border-border/50 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-2xs font-mono text-muted-foreground">
          <p>© {new Date().getFullYear()} CaseMind. All rights reserved.</p>
          <p>Product previews use illustrative content, not customer data.</p>
        </div>
      </footer>
    </>
  )
}
