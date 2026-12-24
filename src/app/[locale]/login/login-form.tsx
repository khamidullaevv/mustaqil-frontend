'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';
import {
  Flame,
  Sparkles,
  ArrowRight,
  Eye,
  EyeOff,
  Trophy,
  BookOpen,
  Orbit,
  ShieldCheck,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/context/auth-context';
import { QuoteCarousel, type Quote } from '@/components/landing/quote-carousel';

interface LoginFormProps {
  auth: {
    login: string;
    username: string;
    password: string;
    login_button: string;
    register_link: string;
    login_subtitle?: string;
    username_placeholder?: string;
    password_placeholder?: string;
  };
  common: { error: string };
  validation: {
    username_required: string;
    password_required: string;
  };
  error: { invalid_credentials: string };
  locale: string;
}

export function LoginForm({ auth, validation, error, locale }: LoginFormProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [usernameError, setUsernameError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();
  const { login: authLogin } = useAuth();
  const t = useTranslations('auth.quotes');

  const quotes: Quote[] = [
    { icon: Flame, title: t('q1Title'), text: t('q1Text') },
    { icon: Trophy, title: t('q2Title'), text: t('q2Text') },
    { icon: BookOpen, title: t('q3Title'), text: t('q3Text') },
    { icon: Sparkles, title: t('q4Title'), text: t('q4Text') },
  ];

  const validate = (): boolean => {
    let valid = true;
    if (!username.trim()) {
      setUsernameError(validation.username_required);
      valid = false;
    } else setUsernameError(null);
    if (!password) {
      setPasswordError(validation.password_required);
      valid = false;
    } else setPasswordError(null);
    return valid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);
    try {
      await authLogin({ username, password });
      router.replace(locale ? `/${locale}/dashboard` : '/dashboard');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : error.invalid_credentials;
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#030307] px-4 py-24 text-white">
      {/* Статичные космические градиенты без тяжёлого blur */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 12% 18%, rgba(103,232,249,0.10), transparent 42%), radial-gradient(circle at 88% 78%, rgba(251,191,36,0.09), transparent 45%), radial-gradient(circle at 50% 0%, rgba(251,146,60,0.06), transparent 50%)',
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.45) 1px, transparent 1px), radial-gradient(rgba(103,232,249,0.35) 1px, transparent 1px)',
          backgroundSize: '86px 86px, 132px 132px',
          backgroundPosition: '0 0, 43px 43px',
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.6)_100%)]" />

      <div className="relative z-10 grid w-full max-w-5xl items-center gap-8 lg:grid-cols-2">
        {/* Терминал входа */}
        <div className="relative mx-auto w-full max-w-md lg:mx-0">
          <div className="card-glow relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#07070f]/95 p-7 shadow-[0_24px_80px_-30px_rgba(0,0,0,0.95)] sm:p-8">
            <span className="pointer-events-none absolute left-0 top-0 h-4 w-4 border-l border-t border-ion-300/50" />
            <span className="pointer-events-none absolute bottom-0 right-0 h-4 w-4 border-b border-r border-accent-300/50" />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ion-300/50 to-transparent" />

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-7 w-7 items-center justify-center">
                  <span className="absolute inset-0 rounded-full border border-white/10" />
                  <span className="absolute h-5 w-5 rounded-full border border-accent-300/70 [transform:rotate(-25deg)_scaleX(1.6)] transition-transform duration-700 hover:rotate-[335deg]" />
                  <span className="relative h-2.5 w-2.5 rounded-full bg-black ring-1 ring-white/20" />
                  <span className="absolute right-1 top-1 h-1 w-1 rounded-full bg-accent-300 shadow-[0_0_10px_2px_rgba(251,191,36,0.85)]" />
                </span>
                <div className="flex flex-col leading-none">
                  <span className="text-sm font-semibold tracking-tight text-white">
                    Mustaqil<span className="text-accent-300">.</span>
                  </span>
                  <span className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.22em] text-slate-500">
                    SYS // AUTH.LOGIN
                  </span>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-emerald-300/90">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_2px_rgba(52,211,153,0.6)]" />
                ONLINE
              </span>
            </div>

            <h1 className="mt-6 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {auth.login}
            </h1>
            <p className="mt-1.5 text-sm text-slate-400">
              {auth.login_subtitle ?? 'Welcome back'}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username" className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
                  {auth.username}
                </Label>
                <Input
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder={auth.username_placeholder ?? auth.username}
                  disabled={isLoading}
                  aria-invalid={!!usernameError}
                  className="h-11 rounded-xl border-white/10 bg-white/[0.03] text-white placeholder:text-slate-600 transition-colors focus-visible:border-ion-300/50 focus-visible:ring-2 focus-visible:ring-ion-300/25"
                />
                {usernameError && (
                  <p className="animate-in fade-in slide-in-from-top-1 text-xs text-destructive">
                    {usernameError}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
                  {auth.password}
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={auth.password_placeholder ?? auth.password}
                    disabled={isLoading}
                    aria-invalid={!!passwordError}
                    className="h-11 rounded-xl border-white/10 bg-white/[0.03] pr-11 text-white placeholder:text-slate-600 transition-colors focus-visible:border-ion-300/50 focus-visible:ring-2 focus-visible:ring-ion-300/25"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="group absolute right-2.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 transition-colors hover:text-ion-300"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 transition-transform duration-500 group-hover:rotate-180" />
                    ) : (
                      <Eye className="h-4 w-4 transition-transform duration-500 group-hover:rotate-180" />
                    )}
                  </button>
                </div>
                {passwordError && (
                  <p className="animate-in fade-in slide-in-from-top-1 text-xs text-destructive">
                    {passwordError}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="group relative h-11 w-full overflow-hidden rounded-full border border-accent-300/40 bg-gradient-to-r from-accent-300 via-accent-400 to-flare-400 font-semibold text-black shadow-[0_0_34px_-12px_rgba(251,191,36,0.9)] transition-[transform,filter] duration-300 hover:-translate-y-0.5 hover:brightness-110"
              >
                <span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="absolute -inset-10 animate-[spin_2.6s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0deg,rgba(255,255,255,0.5)_45deg,transparent_95deg)]" />
                </span>
                {isLoading ? (
                  <span className="relative z-10 inline-flex items-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-black/30 border-t-black" />
                    {auth.login_button}...
                  </span>
                ) : (
                  <span className="relative z-10 inline-flex items-center gap-2">
                    {auth.login_button}
                    <span className="inline-flex h-4 w-4 items-center justify-center transition-transform duration-700 group-hover:rotate-[360deg]">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </span>
                )}
              </Button>
            </form>

            <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4 text-sm">
              <Link
                href="/register"
                className="group inline-flex items-center gap-2 text-slate-400 transition-colors hover:text-accent-300"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent-300/40 transition-transform duration-500 group-hover:rotate-[360deg] group-hover:bg-accent-300" />
                {auth.register_link}
              </Link>
            </div>

            <div className="mt-5 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3 w-3 text-ion-300/70" />
                SECURE CHANNEL
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Orbit className="h-3 w-3 animate-[spin_8s_linear_infinite] text-accent-300/70" />
                41.31° N
              </span>
            </div>
          </div>
        </div>

        {/* Мотивационная орбитальная панель */}
        <div className="hidden lg:block">
          <QuoteCarousel quotes={quotes} />
        </div>
      </div>
    </div>
  );
}