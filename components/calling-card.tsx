const LINKEDIN_URL = 'https://www.linkedin.com/in/derekdhammaloka'

const tools = ['Python', 'React', 'NumPy', 'SciPy', 'Pandas']

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  )
}

export function CallingCard() {
  return (
    <article className="w-full max-w-lg overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-[0_1px_2px_rgba(30,42,45,0.04),0_12px_32px_-16px_rgba(30,42,45,0.18)] animate-in fade-in slide-in-from-bottom-2 duration-500 motion-reduce:animate-none">
      <div className="h-1.5 bg-primary" aria-hidden="true" />
      <div className="flex flex-col gap-6 px-8 pt-9 pb-8">
        <header className="flex flex-col gap-2">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-primary">
            Python Developer
          </p>
          <h1 className="text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Derek Dhammaloka
          </h1>
        </header>

        <p className="text-pretty leading-relaxed text-muted-foreground">
          I build web applications and turn data into clear answers, specializing in web
          development and analysis with Python and React.
        </p>

        <ul className="flex flex-wrap gap-2" aria-label="Tools I work with">
          {tools.map((tool) => (
            <li
              key={tool}
              className={
                tool === 'Python'
                  ? 'rounded-full border border-primary px-2.5 py-1 font-mono text-sm text-accent-foreground'
                  : 'rounded-full border border-border px-2.5 py-1 font-mono text-sm'
              }
            >
              {tool}
            </li>
          ))}
        </ul>

        <hr className="border-border" />

        <footer className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">Open to projects and collaborations</p>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <LinkedInIcon />
            Connect on LinkedIn
          </a>
        </footer>
      </div>
    </article>
  )
}
