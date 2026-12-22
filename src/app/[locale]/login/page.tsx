import { setRequestLocale, getTranslations } from 'next-intl/server';
import { hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { LoginForm } from '@/app/[locale]/login/login-form';

export default async function LoginPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const auth = await getTranslations('auth');
  const common = await getTranslations('common');
  const validation = await getTranslations('validation');
  const error = await getTranslations('error');

  return (
    <LoginForm
      locale={locale}
      auth={{
        login: auth('login'),
        username: auth('username'),
        password: auth('password'),
        login_button: auth('login_button'),
        register_link: auth('register_link'),
        login_subtitle: auth('login_subtitle'),
        username_placeholder: auth('username_placeholder'),
        password_placeholder: auth('password_placeholder'),
      }}
      common={{ error: common('error') }}
      validation={{
        username_required: validation('username_required'),
        password_required: validation('password_required'),
      }}
      error={{ invalid_credentials: error('invalid_credentials') }}
    />
  );
}