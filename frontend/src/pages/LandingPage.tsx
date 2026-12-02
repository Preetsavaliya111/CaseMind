import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, Check } from 'lucide-react';
import { useAuth } from '@/app/providers';
import { Button } from '@/components/ui';
import { LandingNav } from '@/features/landing/components/LandingNav';
import { motion } from 'framer-motion';
import { IntroAnimation } from '@/components/IntroAnimation';
import { HeroVisual } from '@/features/landing/components/HeroVisual'
import { InteractiveProductDemo } from '@/features/landing/components/InteractiveProductDemo'
import { ProblemSolutionSection } from '@/features/landing/components/ProblemSolutionSection'
import { FeatureShowcase } from '@/features/landing/components/FeatureShowcase'
import { WorkflowSection } from '@/features/landing/components/WorkflowSection'
import { ArchitectureSection } from '@/features/landing/components/ArchitectureSection'
import { TrustSection } from '@/features/landing/components/TrustSection'
import { FaqSection } from '@/features/landing/components/FaqSection'
import { LandingFooter } from '@/features/landing/components/LandingFooter'
import '@/styles/marketing.css'

const navigationItems: [string, string][] = [
  ['Product', 'product'],
  ['Features', 'features'],
  ['How It Works', 'how-it-works'],
  ['Architecture', 'architecture'],
  ['Trust', 'trust'],
  ['FAQ', 'faq'],
]

export function LandingPage() {
  const { isAuthenticated, isLoading } = useAuth()
  const destination = isAuthenticated ? '/dashboard' : '/register'
  const action = isAuthenticated ? 'Open workspace' : 'Create your workspace'

  const renderHeroCta = (className = '') =>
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
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.8 } } }}
      className="marketing min-h-screen bg-background text-foreground selection:bg-primary/20"
    >
      <IntroAnimation onComplete={() => {}} />
      {/* Skip to Main Content Link for Keyboard Accessibility */}
      <a
        href="#main-content"
        className="sr-only fixed left-4 top-4 z-[60] rounded-lg bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:outline-none focus:ring-2 focus:ring-primary"
      >
        Skip to main content
      </a>

      {/* Navigation */}
      <LandingNav navigation={navigationItems} />

      <main id="main-content">
        {/* HERO SECTION */}
        <section
          className="marketing-container relative pb-16 pt-16 sm:pb-24 lg:pt-24 overflow-hidden glass neon-glow"
          aria-labelledby="hero-title"
        >
          {/* Ambient Lighting Grids */}
          <div className="marketing-hero-grid pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

          <div className="relative text-center max-w-4xl mx-auto space-y-6">
            <div>
              <span className="marketing-eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-primary animate-ping" />
                Enterprise Support Intelligence & Organizational Memory
              </span>
            </div>

            {/* Exact Headline as requested by prompt (Single H1 on the page) */}
            <h1
              id="hero-title"
              className="text-balance font-display text-4xl font-extrabold leading-[1.08] tracking-[-0.045em] sm:text-6xl lg:text-7xl text-foreground"
            >
              Your Support Team's Intelligence,{' '}
              <span className="bg-gradient-to-r from-primary via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                Finally Connected.
              </span>
            </h1>

            {/* Supporting Copy as requested by prompt */}
            <p className="mx-auto max-w-2xl text-base sm:text-xl leading-relaxed text-muted-foreground font-normal">
              CaseMind transforms resolved support cases into organizational intelligence — uncovering root causes, recommending proven resolutions, and helping teams solve problems faster.
            </p>

            {/* Clear Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              {renderHeroCta('h-13 px-7 text-sm font-semibold shadow-xl shadow-primary/20 neon-glow')}
              <Button variant="outline" className="h-13 px-6 text-sm font-medium border-border/80 bg-card/60 backdrop-blur-md glass neon-glow" asChild>
                <a href="#product-preview">
                  Explore CaseMind
                  <ArrowDown className="ml-2 h-4 w-4 text-muted-foreground" aria-hidden="true" />
                </a>
              </Button>
            </div>

            {/* Trust Checklist Badges */}
            <div className="pt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-mono text-muted-foreground">
              {[
                'Tenant-Isolated Qdrant Indexing',
                'Verifiable Evidence Citations',
                'Zero Model Retraining on Customer Data',
              ].map((label) => (
                <span key={label} className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  {label}
                </span>
              ))}
            </div>
          </div>

          {/* Cinematic Neural Engine Visual */}
          <div className="mt-14">
            <HeroVisual />
          </div>

          {/* Interactive Product Preview Studio */}
          <InteractiveProductDemo />
        </section>

        {/* Problem and Solution Section */}
        <ProblemSolutionSection />

        {/* Feature Showcase (8 Pillars) */}
        <FeatureShowcase />

        {/* How It Works End-to-End Workflow */}
        <WorkflowSection />

        {/* Interactive Architecture Section */}
        <ArchitectureSection />

        {/* Trust & Enterprise Security Section */}
        <TrustSection />

        {/* FAQ Section */}
        <FaqSection />
      </main>

      {/* Final Call to Action & Footer */}
      <LandingFooter />
    </motion.div>
  )
}
