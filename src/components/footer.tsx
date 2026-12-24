import Link from 'next/link';
import { getTranslations } from 'next-intl/server';

export async function Footer({ locale }: { locale: string }) {
  const t = await getTranslations('landing.footer');
  const nav = await getTranslations('nav');

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-void">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-300/30 to-transparent" />
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[80vw] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(103,232,249,0.08),transparent_65%)] blur-2xl" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-14 sm:grid-cols-3 sm:px-6 lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-5 w-5 items-center justify-center">
              <span
                className="absolute h-5 w-5 rounded-full border border-accent-300/40"
                style={{ transform: 'rotate(-25deg) scaleX(1.5)' }}
              />
              <span className="h-1.5 w-1.5 rounded-full bg-accent-300 shadow-[0_0_10px_2px_rgba(251,191,36,0.7)]" />
            </span>
            <span className="text-lg font-semibold tracking-tight text-white">
              Mustaqil
            </span>
          </div>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-400">
            {t('tagline')}
          </p>
          <div className="mt-5 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-600">
            41.3111° N · 69.2797° E
          </div>
        </div>

        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
            {t('nav')}
          </div>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
            {[
              { href: '#features', label: t('features') },
              { href: '#how', label: t('how') },
              { href: '#subjects', label: t('subjects') },
              { href: '#faq', label: t('faq') },
            ].map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="group inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <span className="h-1 w-1 rounded-full bg-ion-300/0 transition group-hover:bg-ion-300" />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
            {t('account')}
          </div>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
            <li>
              <Link
                href={`/${locale}/login`}
                className="group inline-flex items-center gap-2 transition-colors hover:text-white"
              >
                <span className="h-1 w-1 rounded-full bg-ion-300/0 transition group-hover:bg-ion-300" />
                {nav('login')}
              </Link>
            </li>
            <li>
              <Link
                href={`/${locale}/register`}
                className="group inline-flex items-center gap-2 transition-colors hover:text-white"
              >
                <span className="h-1 w-1 rounded-full bg-ion-300/0 transition group-hover:bg-ion-300" />
                {nav('register')}
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/[0.06] py-5">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-600 sm:flex-row sm:px-6 lg:px-8">
          <span>
            © {new Date().getFullYear()} Mustaqil Startup. {t('rights')}
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_2px_rgba(52,211,153,0.6)]" />
            SYS ONLINE
          </span>
        </div>
      </div>
    </footer>
  );
}