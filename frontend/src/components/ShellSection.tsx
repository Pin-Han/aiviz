import { useState } from 'react'
import { useI18n } from '../i18n'

const MCP_URL = 'https://aiviz-ten.vercel.app/api/mcp'

export function ShellSection() {
  const { t } = useI18n()
  const [copied, setCopied] = useState<'prompt' | 'url' | null>(null)

  const copy = async (kind: 'prompt' | 'url', text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(kind)
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'shell_prompt_copy', { copy_target: kind })
      }
      window.setTimeout(() => setCopied(null), 2000)
    } catch {
      setCopied(null)
    }
  }

  const steps = [1, 2, 3, 4]

  return (
    <section className="mt-16 max-w-3xl w-full animate-fade-in-up stagger-3" aria-label={t('landing.shell.title')}>
      <div className="glass-card p-6 sm:p-8 text-left">
        <p className="text-xs font-mono tracking-[0.2em] text-accent mb-2">{t('landing.shell.eyebrow')}</p>
        <h2 className="text-xl sm:text-2xl font-bold text-text-primary tracking-tight mb-3">
          {t('landing.shell.title')}
        </h2>
        <p className="text-sm text-text-muted leading-relaxed mb-6">{t('landing.shell.intro')}</p>

        <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          {steps.map((n) => (
            <li key={n} className="rounded-xl border border-border bg-bg/40 p-4">
              <span className="text-xs font-mono text-accent">{String(n).padStart(2, '0')}</span>
              <h3 className="text-sm font-semibold text-text-primary mt-1 mb-1">{t(`landing.shell.step${n}.title`)}</h3>
              <p className="text-sm text-text-muted leading-relaxed">{t(`landing.shell.step${n}.desc`)}</p>
            </li>
          ))}
        </ol>

        <h3 className="text-sm font-semibold text-text-primary mb-2">{t('landing.shell.connect.title')}</h3>
        <p className="text-sm text-text-muted leading-relaxed mb-3">{t('landing.shell.connect.desc')}</p>
        <div className="flex flex-col sm:flex-row gap-2 mb-6">
          <code className="flex-1 text-xs sm:text-sm font-mono bg-bg/60 border border-border rounded-lg px-3 py-2.5 text-text-primary break-all">
            {MCP_URL}
          </code>
          <button
            onClick={() => copy('url', MCP_URL)}
            className="text-xs font-medium px-4 py-2.5 rounded-lg border border-border text-text-primary hover:border-border-hover transition-colors cursor-pointer"
          >
            {copied === 'url' ? t('landing.shell.copied') : t('landing.shell.copyUrl')}
          </button>
        </div>

        <h3 className="text-sm font-semibold text-text-primary mb-2">{t('landing.shell.prompt.title')}</h3>
        <pre className="text-xs sm:text-sm leading-relaxed whitespace-pre-wrap bg-bg/60 border border-border rounded-lg px-4 py-3 text-text-primary mb-3 font-sans">
          {t('landing.shell.prompt.text')}
        </pre>
        <button
          onClick={() => copy('prompt', t('landing.shell.prompt.text'))}
          className="text-xs font-medium px-4 py-2.5 rounded-lg bg-accent text-white hover:bg-accent/90 transition-colors cursor-pointer"
        >
          {copied === 'prompt' ? t('landing.shell.copied') : t('landing.shell.copyPrompt')}
        </button>

        <p className="text-xs text-text-dim leading-relaxed mt-6">{t('landing.shell.note')}</p>
      </div>
    </section>
  )
}
