import {
  AlertTriangle, ArrowRight, BookOpen, Brain, CheckCircle2,
  Clock, Database, FileText, Ticket, Users, Flame,
  Activity, ShieldCheck, MessageSquare, Search, Upload,
  Sparkles, Layers
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle, SkeletonCard, Button, Badge } from '@/components/ui'
import { EmptyState, PriorityBadge } from '@/components/common'
import { StatCard } from '@/components/common/StatCard'
import { TicketTrendChart } from '@/components/charts'
import { useDashboardOverview, useWorkspaceDashboard } from '@/features/dashboard/hooks/useDashboard'
import { formatDateTime } from '@/utils'
import { useAuth } from '@/app/providers'
import { hasPermission } from '@/permissions'
import { GettingStartedChecklist } from '@/features/onboarding/GettingStartedChecklist'

export function DashboardPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { data, isLoading, isError, refetch } = useDashboardOverview()
  const { data: workspace, isLoading: workspaceLoading } = useWorkspaceDashboard()
  const isCustomer = Boolean(user?.roles.includes('customer'))
  const canViewMemory = hasPermission(user, 'memory.view')
  const canViewDocuments = hasPermission(user, 'documents.view')
  const canCreateCases = hasPermission(user, 'tickets.create')

  if (isLoading || workspaceLoading) {
    return (
      <div className="mx-auto grid max-w-7xl gap-4 p-6 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>
    )
  }

  if (isError || !data) {
    return (
      <div className="p-6">
        <EmptyState
          icon={AlertTriangle}
          title="Command Center unavailable"
          description="Operational data could not be loaded."
          action={{ label: 'Try again', onClick: () => refetch() }}
        />
      </div>
    )
  }

  const greetingTime =
    new Date().getHours() < 12
      ? 'morning'
      : new Date().getHours() < 18
      ? 'afternoon'
      : 'evening'

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-6">
      {/* Sleek Command Center Hero Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-mono text-2xs uppercase tracking-[0.2em] font-semibold text-primary">
              {workspace?.role.replace(/_/g, ' ') ?? (isCustomer ? 'Support Workspace' : 'Live Organization Intelligence')}
            </span>
          </div>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Good {greetingTime}, {user?.name.split(' ')[0]}
          </h1>
          <p className="mt-1 text-xs text-muted-foreground">
            Here’s what needs your attention across active cases and organizational intelligence today.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="hidden lg:flex items-center gap-3 rounded-lg border border-border/70 bg-card/70 px-3 py-1.5 font-mono text-2xs text-muted-foreground">
            <span className="flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-cyan-400" /> Tenant Scoped</span>
            <span className="flex items-center gap-1.5"><Database className="h-3.5 w-3.5 text-primary" /> Qdrant Connected</span>
          </div>
          {canCreateCases && (
            <Button size="sm" onClick={() => navigate('/tickets/new')} className="gap-2 shadow-md">
              <Ticket className="h-4 w-4" />
              New Case
            </Button>
          )}
        </div>
      </div>

      {/* Quick Action Pills */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {canCreateCases && (
          <QuickAction
            icon={Ticket}
            label="Create Case"
            description="Record a customer issue"
            onClick={() => navigate('/tickets/new')}
            primary
          />
        )}
        {hasPermission(user, 'chat.use') && (
          <QuickAction
            icon={MessageSquare}
            label="Ask CaseMind"
            description="Get an answer with sources"
            onClick={() => navigate('/chat')}
          />
        )}
        <QuickAction
          icon={Search}
          label="Search Knowledge"
          description="Find proven guidance"
          onClick={() => navigate('/knowledge')}
        />
        {canViewDocuments && (
          <QuickAction
            icon={Upload}
            label="Upload Document"
            description="Add a trusted source"
            onClick={() => navigate('/documents')}
          />
        )}
      </div>

      <GettingStartedChecklist data={data} />

      {/* Workspace Role Metrics & Priorities */}
      {workspace && (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {workspace.metrics.map((metric, index) => {
              const icons = [Activity, Users, Flame, ShieldCheck]
              const Icon = icons[index % icons.length]
              return (
                <button
                  key={metric.key}
                  type="button"
                  className="text-left group"
                  onClick={() => metric.locator && navigate(metric.locator)}
                  disabled={!metric.locator}
                >
                  <StatCard
                    title={metric.label}
                    value={metric.value}
                    icon={Icon}
                    iconClassName={
                      metric.tone === 'critical'
                        ? 'bg-destructive/15 text-destructive'
                        : metric.tone === 'warning'
                        ? 'bg-warning/15 text-warning'
                        : metric.tone === 'success'
                        ? 'bg-success/15 text-success'
                        : 'bg-primary/10 text-primary'
                    }
                    description={metric.locator ? 'Open workspace' : undefined}
                  />
                </button>
              )
            })}
          </div>

          <Card className="border-border/80 bg-card/85 backdrop-blur-md shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" />
                <span>Role Priorities & Service Directives</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 md:grid-cols-3">
                {workspace.priorities.map((priority, index) => (
                  <div key={priority} className="flex gap-3 rounded-xl border border-border/70 bg-muted/20 p-3.5 transition-colors hover:border-primary/40">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-2xs font-bold text-primary-foreground shadow-sm">
                      {index + 1}
                    </span>
                    <p className="text-xs leading-relaxed text-muted-foreground">{priority}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </>
      )}

      {/* Core Telemetry Metric Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Open Cases"
          value={data.open_cases}
          icon={Ticket}
          description={`${data.total_cases} total registered cases`}
        />
        <StatCard
          title="Resolved Today"
          value={data.resolved_today}
          icon={CheckCircle2}
          iconClassName="bg-emerald-500/10 text-emerald-400"
          description="Based on recorded status changes"
        />
        <StatCard
          title="Average Resolution"
          value={data.average_resolution_hours === null ? '—' : `${data.average_resolution_hours}h`}
          icon={Clock}
          iconClassName="bg-amber-500/10 text-amber-400"
          description="Across closed investigations"
        />
        <StatCard
          title="Critical Open Cases"
          value={data.critical_cases}
          icon={AlertTriangle}
          iconClassName="bg-destructive/10 text-destructive"
          description="Requires immediate attention"
        />
      </div>

      {/* Middle Grid: Case Flow Trend Chart & Knowledge Readiness */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2 border-border/80 bg-card/85 backdrop-blur-md shadow-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-semibold">Case Flow & Resolution Dynamics</CardTitle>
              <Badge variant="secondary" className="font-mono text-2xs">
                Last 7 days
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            {data.trends.some((point) => point.created || point.resolved) ? (
              <TicketTrendChart data={data.trends} />
            ) : (
              <EmptyState
                title="No recent case activity"
                description="Created and resolved case trends will appear here."
              />
            )}
          </CardContent>
        </Card>

        {/* Knowledge Readiness Panel */}
        <Card className="border-border/80 bg-card/85 backdrop-blur-md shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base font-semibold">
              <Brain className="h-4 w-4 text-primary" />
              <span>{isCustomer ? 'Self-Service Knowledge' : 'Intelligence Readiness'}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {canViewMemory && (
              <ReadinessRow
                icon={Database}
                label="Verified Memory Items"
                value={data.verified_memory}
                action={() => navigate('/memory')}
              />
            )}
            <ReadinessRow
              icon={BookOpen}
              label="Published Articles"
              value={data.published_knowledge}
              action={() => navigate('/knowledge')}
            />
            {canViewDocuments && (
              <ReadinessRow
                icon={FileText}
                label="Indexed AI Documents"
                value={data.indexed_documents}
                action={() => navigate('/documents')}
              />
            )}

            {!isCustomer &&
              (data.draft_memory > 0 || data.documents_pending > 0 || data.documents_failed > 0) && (
                <div className="rounded-xl border border-border/80 bg-muted/30 p-3 text-xs text-muted-foreground space-y-1">
                  {data.draft_memory > 0 && <p>• {data.draft_memory} memory item(s) awaiting review</p>}
                  {data.documents_pending > 0 && <p>• {data.documents_pending} document(s) currently being indexed</p>}
                  {data.documents_failed > 0 && (
                    <p className="text-destructive font-semibold">• {data.documents_failed} document(s) need attention</p>
                  )}
                </div>
              )}

            <Button className="w-full mt-2 gap-2 shadow-sm" size="sm" onClick={() => navigate('/chat')}>
              <Sparkles className="h-3.5 w-3.5" />
              Ask CaseMind Intelligence
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Cases Needing Attention */}
      <Card className="border-border/80 bg-card/85 backdrop-blur-md shadow-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <Layers className="h-4 w-4 text-primary" />
              <span>Cases Needing Immediate Attention</span>
            </CardTitle>
            <Button variant="ghost" size="sm" className="gap-1 text-xs" onClick={() => navigate('/tickets')}>
              View all cases
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {data.attention_cases.length === 0 ? (
            <EmptyState
              title="No critical cases need attention"
              description="Critical and high-priority open cases will appear here."
            />
          ) : (
            <div className="divide-y divide-border/60 rounded-xl border border-border/80 bg-background/60 overflow-hidden">
              {data.attention_cases.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(`/tickets/${item.id}`)}
                  className="flex w-full items-center justify-between gap-4 p-4 text-left transition-colors hover:bg-muted/40 group"
                >
                  <div className="min-w-0">
                    <p className="font-mono text-2xs font-semibold text-primary">{item.case_number}</p>
                    <p className="truncate text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                      {item.subject}
                    </p>
                    <p className="mt-1 text-2xs text-muted-foreground">
                      <span className="capitalize">{item.status}</span> · Updated {formatDateTime(item.updated_at)}
                    </p>
                  </div>
                  <PriorityBadge priority={item.priority as 'low' | 'medium' | 'high' | 'critical'} />
                </button>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

function QuickAction({
  icon: Icon,
  label,
  description,
  onClick,
  primary = false,
}: {
  icon: typeof Ticket
  label: string
  description: string
  onClick: () => void
  primary?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-3.5 rounded-xl border p-4 text-left transition-all duration-200 ${
        primary
          ? 'border-primary bg-primary text-primary-foreground shadow-md hover:opacity-95 ring-1 ring-primary/40'
          : 'border-border/80 bg-card/85 hover:border-primary/40 hover:bg-card hover:shadow-md'
      }`}
    >
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
          primary ? 'bg-primary-foreground/15 text-primary-foreground' : 'bg-primary/10 text-primary'
        }`}
      >
        <Icon className="h-5 w-5" />
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-semibold truncate">{label}</span>
        <span
          className={`mt-0.5 block text-xs truncate ${
            primary ? 'text-primary-foreground/80' : 'text-muted-foreground'
          }`}
        >
          {description}
        </span>
      </span>
    </button>
  )
}

function ReadinessRow({
  icon: Icon,
  label,
  value,
  action,
}: {
  icon: typeof Database
  label: string
  value: number
  action: () => void
}) {
  return (
    <button
      type="button"
      onClick={action}
      className="flex w-full items-center justify-between rounded-xl border border-border/70 bg-card/60 p-3 text-left transition-all hover:border-primary/50 hover:bg-card"
    >
      <span className="flex items-center gap-2.5 text-xs text-muted-foreground font-medium">
        <Icon className="h-4 w-4 text-primary" />
        {label}
      </span>
      <strong className="font-mono text-sm font-bold text-foreground">{value}</strong>
    </button>
  )
}
