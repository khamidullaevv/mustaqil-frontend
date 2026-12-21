import Link from 'next/link';

export function Footer({ locale }: { locale: string }) {
  return (
    <footer className="border-t border-slate-200/60 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] backdrop-blur-lg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-3 gap-8">
        <div>
          <div className="font-bold text-lg bg-gradient-to-r from-brand-700 to-brand-500 dark:from-brand-300 dark:to-accent-300 bg-clip-text text-transparent">
            Mustaqil
          </div>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Подготовка к Milliy sertifikat каждый день.
          </p>
        </div>
        <div>
          <div className="font-semibold text-slate-900 dark:text-white text-sm">Навигация</div>
          <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <li><a href="#features" className="hover:text-brand-600 transition-colors">Возможности</a></li>
            <li><a href="#how" className="hover:text-brand-600 transition-colors">Как это работает</a></li>
            <li><a href="#subjects" className="hover:text-brand-600 transition-colors">Предметы</a></li>
            <li><a href="#faq" className="hover:text-brand-600 transition-colors">FAQ</a></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold text-slate-900 dark:text-white text-sm">Аккаунт</div>
          <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <li><Link href={`/${locale}/login`} className="hover:text-brand-600 transition-colors">Войти</Link></li>
            <li><Link href={`/${locale}/register`} className="hover:text-brand-600 transition-colors">Регистрация</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-100 dark:border-white/10 py-5 text-center text-xs text-slate-500 dark:text-slate-400">
        © {new Date().getFullYear()} Mustaqil Startup. Все права защищены.
      </div>
    </footer>
  );
}