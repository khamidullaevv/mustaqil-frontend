import Link from 'next/link';
import { getTranslations } from 'next-intl/server';

export async function Footer({ locale }: { locale: string }) {
  const t = await getTranslations('landing.footer');
  const nav = await getTranslations('nav');

  return (
    <footer className="border-t border-white/10 bg-white/[0.02] backdrop-blur-lg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-3 gap-8">
        <div>
          <div className="font-bold text-lg bg-gradient-to-r from-brand-300 via-fuchsia-300 to-accent-300 bg-clip-text text-transparent">
            Mustaqil
          </div>
          <p className="mt-2 text-sm text-slate-400">{t('tagline')}</p>
        </div>
        <div>
          <div className="font-semibold text-white text-sm">{t('nav')}</div>
          <ul className="mt-3 space-y-2 text-sm text-slate-400">
            <li><a href="#features" className="hover:text-white transition-colors duration-300">{t('features')}</a></li>
            <li><a href="#how" className="hover:text-white transition-colors duration-300">{t('how')}</a></li>
            <li><a href="#subjects" className="hover:text-white transition-colors duration-300">{t('subjects')}</a></li>
            <li><a href="#faq" className="hover:text-white transition-colors duration-300">{t('faq')}</a></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold text-white text-sm">{t('account')}</div>
          <ul className="mt-3 space-y-2 text-sm text-slate-400">
            <li><Link href={`/${locale}/login`} className="hover:text-white transition-colors duration-300">{nav('login')}</Link></li>
            <li><Link href={`/${locale}/register`} className="hover:text-white transition-colors duration-300">{nav('register')}</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Mustaqil Startup. {t('rights')}
      </div>
    </footer>
  );
}