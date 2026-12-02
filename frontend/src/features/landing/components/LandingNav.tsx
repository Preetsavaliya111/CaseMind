import { useRef, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Brain, Menu, X } from 'lucide-react'
import { useAuth } from '@/app/providers'
import { Button } from '@/components/ui'
import { ThemeToggle } from '@/components/common'

interface LandingNavProps {
  navigation: [string, string][]
}

export function LandingNav({ navigation }: LandingNavProps) {
  const { isAuthenticated, isLoading } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  const destination = isAuthenticated ? '/dashboard' : '/register'
  const action = isAuthenticated ? 'Open workspace' : 'Create your workspace'

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const renderCta = (className = '') =>
    isLoading ? (
      <Button className={className} disabled>
        Loading workspace…
      </Button>
    ) : (
      <Button className={className} asChild>
        <Link to={destination}>
          {action}
          <ArrowRight aria-hidden="true" className="ml-1.5 h-4 w-4" />
        </Link>
      </Button>
    )

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-border/80 bg-background/90 backdrop-blur-xl shadow-lg shadow-black/5'
          : 'border-b border-border/40 bg-background/70 backdrop-blur-md'
      }`}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) {
          setMenuOpen(false)
          menuButton.current?.focus()
        }
      }}
    >
      <div className="marketing-container flex h-20 items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 font-display font-bold tracking-tight text-foreground" aria-label="CaseMind home">
          <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-md shadow-primary/25">
            <span className="absolute inset-0 rounded-lg bg-primary animate-ping opacity-25" />
            <Brain className="relative z-10 h-4 w-4" aria-hidden="true" />
          </span>
          <span className="text-base tracking-[0.08em] font-extrabold uppercase">CaseMind</span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 text-sm font-medium text-muted-foreground lg:flex">
          {navigation.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              className="transition-colors hover:text-foreground text-xs uppercase tracking-wider font-mono hover:text-primary"
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Action Buttons & Theme Toggle */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <div className="hidden items-center gap-2 md:flex">
            {!isAuthenticated && (
              <Button variant="ghost" size="sm" asChild>
                <Link to="/login">Sign in</Link>
              </Button>
            )}
            {renderCta('h-9 px-4 text-xs font-semibold shadow-md')}
          </div>

          {/* Mobile menu trigger */}
          <button
            ref={menuButton}
            type="button"
            className="rounded-lg border border-border p-2 text-muted-foreground hover:bg-muted hover:text-foreground lg:hidden"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            aria-controls="marketing-mobile-nav"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
          </button>
        </div>
      </div>

      {/* Accessible Mobile Menu */}
      {menuOpen && (
        <nav
          id="marketing-mobile-nav"
          aria-label="Mobile navigation"
          className="marketing-container flex flex-col gap-4 border-t border-border/80 bg-background/95 py-6 backdrop-blur-xl lg:hidden shadow-xl"
          onClick={() => setMenuOpen(false)}
        >
          {navigation.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              className="py-1 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              {label}
            </a>
          ))}
          <div className="pt-3 border-t border-border flex flex-col gap-3">
            {!isAuthenticated && (
              <Button variant="outline" className="w-full justify-center" asChild>
                <Link to="/login">Sign in</Link>
              </Button>
            )}
            {renderCta('w-full justify-center')}
          </div>
        </nav>
      )}
    </header>
  )
}
