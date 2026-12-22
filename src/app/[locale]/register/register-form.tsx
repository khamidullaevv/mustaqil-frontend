'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';
import { Flame, Sparkles, ArrowRight, Eye, EyeOff, Trophy, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { register } from '@/lib/api';
import { useAuth } from '@/context/auth-context';
import { QuoteCarousel, type Quote } from '@/components/landing/quote-carousel';

interface RegisterFormProps {
  auth: {
    register: string;
    username: string;
    email: string;
    password: string;
    register_button: string;
    login_link: string;
    register_subtitle?: string;
    username_placeholder?: string;
    password_placeholder?: string;
    email_placeholder?: string;
  };
  common: { error: string };
  validation: {
    username_required: string;
    password_min: string;
  };
  locale: string;
}

export function RegisterForm({ auth, common, validation, locale }: RegisterFormProps) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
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
    if (!password || password.length < 8) {
      setPasswordError(validation.password_min);
      valid = false;
    } else setPasswordError(null);
    return valid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);
    try {
      await register({ username, email: email || undefined, password });
      await authLogin({ username, password });
      router.replace(`/${locale}/dashboard`);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : common.error;
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden flex items-center justify-center px-4 py-12">
      <div className="absolute -top-40 -left-40 w-[36rem] h-[36rem] bg-brand-400/20 dark:bg-brand-500/20 rounded-full blur-3xl animate-blob pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-[32rem] h-[32rem] bg-accent-400/20 dark:bg-accent-500/15 rounded-full blur-3xl animate-blob animation-delay-2000 pointer-events-none" />

      <div className="relative w-full max-w-5xl grid lg:grid-cols-2 gap-8 items-center">
        {/* На мобильном форма сверху, карусель скрыта; на десктопе — форма справа, карусель слева */}
        <div className="hidden lg:block order-1">
          <QuoteCarousel quotes={quotes} />
        </div>

        <div className="relative z-10 w-full max-w-md mx-auto lg:mx-0 order-2">
          <div className="bg-white/70 dark:bg-white/[0.06] backdrop-blur-xl rounded-3xl border border-white/60 dark:border-white/10 shadow-2xl shadow-slate-900/10 dark:shadow-black/40 p-8 transition-all duration-500">
            <div className="flex items-center gap-2 mb-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-500 opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent-500" />
              </span>
              <Sparkles className="h-4 w-4 text-accent-500" />
              <span className="text-sm font-semibold bg-gradient-to-r from-brand-700 to-brand-500 dark:from-brand-300 dark:to-accent-300 bg-clip-text text-transparent">
                Mustaqil
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white transition-colors duration-300">
              {auth.register}
            </h1>
            <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
              {auth.register_subtitle ?? 'Create your account'}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username" className="text-slate-700 dark:text-slate-200">
                  {auth.username}
                </Label>
                <Input
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder={auth.username_placeholder ?? auth.username}
                  disabled={isLoading}
                  aria-invalid={!!usernameError}
                  className="rounded-xl bg-white/60 dark:bg-white/5 border-white/60 dark:border-white/10 backdrop-blur transition-all duration-300 focus-visible:ring-brand-500"
                />
                {usernameError && (
                  <p className="text-xs text-destructive animate-in fade-in slide-in-from-top-1">
                    {usernameError}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-slate-700 dark:text-slate-200">
                  {auth.email}
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={auth.email_placeholder ?? auth.email}
                  disabled={isLoading}
                  className="rounded-xl bg-white/60 dark:bg-white/5 border-white/60 dark:border-white/10 backdrop-blur transition-all duration-300 focus-visible:ring-brand-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-slate-700 dark:text-slate-200">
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
                    className="rounded-xl bg-white/60 dark:bg-white/5 border-white/60 dark:border-white/10 backdrop-blur pr-10 transition-all duration-300 focus-visible:ring-brand-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {passwordError && (
                  <p className="text-xs text-destructive animate-in fade-in slide-in-from-top-1">
                    {passwordError}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="group w-full h-11 rounded-full bg-gradient-to-r from-brand-600 to-brand-500 text-white font-semibold shadow-lg shadow-brand-600/25 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-600/30 transition-all duration-300"
              >
                {isLoading ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    {auth.register_button}...
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-2">
                    {auth.register_button}
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                )}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <Link
                href={`/${locale}/login`}
                className="text-sm text-slate-600 dark:text-slate-400 hover:text-brand-600 dark:hover:text-accent-400 transition-colors duration-300"
              >
                {auth.login_link}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}