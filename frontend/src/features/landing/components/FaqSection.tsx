const faqs = [
  {
    question: 'Who is CaseMind built for?',
    answer: 'Support teams investigating complex and recurring issues, engineering leads maintaining service quality, and technical specialists who want their resolutions to permanently empower the next person on the team.',
  },
  {
    question: 'How is this different from a shared wiki or document folder?',
    answer: 'CaseMind connects active cases, curated Knowledge articles, uploaded operational documents, and verified Organizational Memory in one unified workspace. You can search across them semantically, inspect exact supporting citations, and preserve reviewed resolutions with their full investigative context.',
  },
  {
    question: 'Can our engineers rely on every AI recommendation?',
    answer: 'AI is a force multiplier, not an autonomous decider. CaseMind retrieves sources your account is permitted to access and explicitly links them to its answers. Review the evidence before acting. When no relevant evidence is found, CaseMind prompts for more documentation rather than generating speculative or hallucinated answers.',
  },
  {
    question: 'What types of documentation can we bring into the workspace?',
    answer: 'You can create structured cases and rich Knowledge articles, or securely upload text-based PDF, DOCX, Markdown, and TXT operational runbooks. Documents display live extraction, chunking, and Qdrant vector indexing statuses.',
  },
  {
    question: 'Where is our organizational data stored?',
    answer: 'Case records and knowledge articles reside in your PostgreSQL database, and uploaded files in private server storage. When AI is configured, sanitized relevant source excerpts are passed to Groq for fast inference and Gemini for dense vector embeddings.',
  },
  {
    question: 'What is required to configure AI capabilities?',
    answer: 'Your administrator configures server-side Groq, Gemini, and Qdrant credentials. Case management, RBAC, workflows, and knowledge curation remain fully operational even without external AI providers.',
  },
]

export function FaqSection() {
  return (
    <section id="faq" className="marketing-container marketing-section" aria-labelledby="faq-heading">
      <div className="grid gap-12 lg:grid-cols-12 items-start">
        <div className="lg:col-span-4 space-y-3">
          <span className="marketing-eyebrow">Clarity First</span>
          <h2 id="faq-heading" className="marketing-heading">
            Frequently answered questions.
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Everything you need to know about CaseMind architecture, data boundaries, and day-to-day operations.
          </p>
        </div>

        <div className="lg:col-span-8 divide-y divide-border/70 border-y border-border/70">
          {faqs.map((faq) => (
            <details key={faq.question} className="group py-5 transition-colors">
              <summary className="flex cursor-pointer list-none items-center justify-between text-base font-semibold text-foreground hover:text-primary">
                <span>{faq.question}</span>
                <span className="ml-4 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border text-xs text-muted-foreground group-open:rotate-45 group-open:border-primary group-open:text-primary transition-transform">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground pr-8">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
