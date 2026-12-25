import Link from 'next/link';
import { getTranslations } from 'next-intl/server';

export async function Footer({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'landing.footer' });
  const nav = await getTranslations({ locale, namespace: 'nav' });

  return (
    <footer className="relative overflow-hidden border-t border-border bg-card/60 dark:bg-void">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-solar-500/40 to-transparent" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-14 sm:grid-cols-3 sm:px-6 lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-6 w-6 items-center justify-center">
              <span className="absolute h-5 w-5 rounded-full border border-solar-600/60 dark:border-accent-300/40" style={{ transform: 'rotate(-25deg) scaleX(1.5)' }} />
              <span className="h-2 w-2 rounded-full bg-[#070a14] ring-1 ring-solar-500/70" />
              <span className="absolute right-0.5 top-0.5 h-1 w-1 rounded-full bg-solar-500 shadow-[0_0_8px_2px_rgba(245,158,11,0.7)]" />
            </span>
            <span className="text-lg font-bold tracking-tight text-foreground">Mustaqil</span>
          </div>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">{t('tagline')}</p>
          <div className="mt-5 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground/80">
            41.3111° N · 69.2797° E
          </div>
        </div>

        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">{t('nav')}</div>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            {[
              { href: '#features', label: t('features') },
              { href: '#how', label: t('how') },
              { href: '#subjects', label: t('subjects') },
              { href: '#faq', label: t('faq') },
            ].map((link) => (
              <li key={link.href}>
                <a href={link.href} className="group inline-flex items-center gap-2 transition-colors hover:text-foreground">
                  <span className="h-1 w-1 rounded-full bg-solar-500/0 transition group-hover:bg-solar-500" />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">{t('account')}</div>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li>
              <Link href="/login" className="group inline-flex items-center gap-2 transition-colors hover:text-foreground">
                <span className="h-1 w-1 rounded-full bg-ion-500/0 transition group-hover:bg-ion-500" />
                {nav('login')}
              </Link>
            </li>
            <li>
              <Link href="/register" className="group inline-flex items-center gap-2 transition-colors hover:text-foreground">
                <span className="h-1 w-1 rounded-full bg-ion-500/0 transition group-hover:bg-ion-500" />
                {nav('register')}
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-border py-5">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
          <span>© {new Date().getFullYear()} Mustaqil Startup. {t('rights')}</span>
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_2px_rgba(16,185,129,0.55)]" />
            SYS ONLINE
          </span>
        </div>
      </div>
    </footer>
  );
}