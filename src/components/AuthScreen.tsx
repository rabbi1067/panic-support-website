/**
 * Entry screen for logged-out users: sign in, create account, reset password.
 */
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Card, Field, LogoMark, PrimaryButton, SafetyNote } from './ui';
import { useLanguage } from '../i18n/LanguageContext';
import AppFooter from './AppFooter';
import { readAuthPersistenceChoice } from '../lib/authPersistence';

type Mode = 'signin' | 'signup' | 'reset';

export default function AuthScreen({
  startupError,
  onGuestHelp,
  onContinueAsGuest,
  onBackToGuest,
}: {
  startupError?: string | null;
  /** Opens guest Panic Mode — calming tools without an account. */
  onGuestHelp?: () => void;
  /** Enters the full guest shell (practice, games, helplines, hospitals,
   * learning, chat, contacts, basic settings) without an account. */
  onContinueAsGuest?: () => void;
  /** Shown when a guest opened sign-in from inside the app. */
  onBackToGuest?: () => void;
}) {
  const { signIn, signUp, resetPassword, signInWithGoogle } = useAuth();
  const { t, tr } = useLanguage();
  const [mode, setMode] = useState<Mode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nickname, setNickname] = useState('');
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [busy, setBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  // Remember-me (LOCAL persistence) vs shared-device (SESSION only).
  // Defaults to this device's last choice; never gates guest help.
  const [rememberMe, setRememberMe] = useState(
    () => readAuthPersistenceChoice() !== 'session',
  );

  const changeMode = (next: Mode) => {
    // Never carry a revealed password across auth modes.
    setShowPassword(false);
    setMode(next);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfo('');
    if (mode === 'signup' && !nickname.trim()) {
      setError(t('auth.nameRequired'));
      return;
    }
    setBusy(true);
    try {
      if (mode === 'signin')
        await signIn(email.trim(), password, { rememberMe });
      else if (mode === 'signup')
        await signUp(email.trim(), password, nickname.trim(), { rememberMe });
      else {
        await resetPassword(email.trim());
        setInfo(t('auth.resetSent'));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : t('auth.somethingWrong'));
    } finally {
      setBusy(false);
    }
  };

  const google = async () => {
    setError('');
    setInfo('');
    setBusy(true);
    try {
      await signInWithGoogle({ rememberMe });
    } catch (err) {
      setError(err instanceof Error ? err.message : t('auth.somethingWrong'));
    } finally {
      setBusy(false);
    }
  };

  const titles: Record<Mode, string> = {
    signin: t('auth.welcomeBack'),
    signup: t('auth.createSpace'),
    reset: t('auth.resetTitle'),
  };

  return (
    <div className="min-h-[calc(100dvh-3.75rem)] flex flex-col items-center justify-center px-5 py-12">
      <div className="w-full max-w-sm rise-in">
        <div className="text-center mb-9">
          <div className="flex justify-center mb-5">
            <LogoMark size="lg" />
          </div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-glow-400 mb-2 font-medium">
            {t('auth.tagline')}
          </p>
          <h1 className="font-display text-3xl text-mist-50 font-medium">
            Panic Support
          </h1>
          <p className="text-mist-500 mt-3 text-sm leading-relaxed">
            {t('auth.subtitle')}
          </p>
        </div>

        <Card className="bg-glow-500/5">
          <h2 className="font-display text-xl text-mist-50 mb-5">{titles[mode]}</h2>
          {startupError && (
            <div
              role="alert"
              className="text-sm text-rosesoft-300 bg-rosesoft-300/10 border border-rosesoft-300/25 rounded-2xl px-3.5 py-2.5 mb-4"
            >
              <p>{startupError}</p>
              <button
                type="button"
                className="underline underline-offset-2 mt-2"
                onClick={() => window.location.reload()}
              >
                {t('auth.reload')}
              </button>
            </div>
          )}
          <form onSubmit={submit}>
            <Field label={t('auth.email')}>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                enterKeyHint={mode === 'reset' ? 'send' : 'next'}
              />
            </Field>
            {mode === 'signup' && (
              <Field label={t('auth.yourName')}>
                <input
                  type="text"
                  required
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  placeholder={t('auth.namePlaceholder')}
                  autoComplete="name"
                  enterKeyHint="next"
                />
              </Field>
            )}
            {mode !== 'reset' && (
              <Field label={t('auth.password')} hint={mode === 'signup' ? t('auth.passwordHint') : undefined}>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                    enterKeyHint="done"
                    className="pr-14"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? t('auth.hidePassword') : t('auth.showPassword')}
                    aria-pressed={showPassword}
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute inset-y-0 right-1 rounded-lg px-2.5 text-xs font-medium text-mist-500 hover:text-glow-300"
                  >
                    {showPassword ? t('auth.hide') : t('auth.show')}
                  </button>
                </div>
              </Field>
            )}
            {mode !== 'reset' && (
              <div className="mb-3">
                <label className="flex min-h-11 cursor-pointer items-center gap-2.5 text-sm text-mist-300">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-5 w-5 shrink-0"
                  />
                  {tr(
                    'Remember me on this device',
                    'এই ডিভাইসে আমাকে মনে রাখুন',
                  )}
                </label>
                <p className="mt-0.5 text-xs leading-relaxed text-mist-500">
                  {rememberMe
                    ? tr(
                        'Stay signed in here. Uncheck on shared devices.',
                        'এখানে সাইন-ইন থাকুন। ভাগ করা ডিভাইসে আনচেক করুন।',
                      )
                    : tr(
                        'Shared device: signed out when tab closes. Panic Mode & helplines always work.',
                        'ভাগ করা ডিভাইস: ট্যাব বন্ধ হলেই সাইন-আউট। Panic Mode ও হেল্পলাইন সবসময় কাজ করে।',
                      )}
                </p>
              </div>
            )}
            {error && (
              <p className="text-sm text-rosesoft-300 bg-rosesoft-300/10 border border-rosesoft-300/25 rounded-2xl px-3.5 py-2.5 mb-3">
                {error}
              </p>
            )}
            {info && (
              <p className="text-sm text-glow-300 bg-glow-500/10 border border-glow-500/25 rounded-2xl px-3.5 py-2.5 mb-3">
                {info}
              </p>
            )}
            <PrimaryButton type="submit" disabled={busy}>
              {busy
                ? t('auth.pleaseWait')
                : mode === 'signin'
                  ? t('auth.signIn')
                  : mode === 'signup'
                    ? t('auth.createAccount')
                    : t('auth.sendReset')}
            </PrimaryButton>
          </form>

          {mode !== 'reset' && (
            <button
              type="button"
              disabled={busy}
              onClick={google}
              className="mt-3 w-full rounded-2xl border border-mist-500/30 bg-mist-500/10 px-4 py-3 text-sm font-medium text-mist-50 transition hover:bg-mist-500/20 disabled:opacity-50"
            >
              {busy ? t('auth.pleaseWait') : t('auth.google')}
            </button>
          )}

          <div className="mt-5 text-center text-sm space-y-2">
            {mode === 'signin' && (
              <>
                <button
                  className="text-glow-300 block w-full"
                  onClick={() => changeMode('signup')}
                >
                  {t('auth.newHere')}
                </button>
                <button
                  className="text-mist-500 hover:text-mist-300 block w-full"
                  onClick={() => changeMode('reset')}
                >
                  {t('auth.forgot')}
                </button>
              </>
            )}
            {mode !== 'signin' && (
              <button
                className="text-glow-300 block w-full"
                onClick={() => changeMode('signin')}
              >
                {t('auth.backToSignIn')}
              </button>
            )}
          </div>
        </Card>

        {onGuestHelp && (
          <button
            type="button"
            onClick={onGuestHelp}
            className="mt-5 w-full rounded-2xl border border-glow-400/30 bg-glow-400/10 px-4 py-3.5 text-sm font-medium text-glow-300 transition hover:bg-glow-400/20"
          >
            {t('auth.guestHelp')}
          </button>
        )}

        {onContinueAsGuest && (
          <>
            <button
              type="button"
              onClick={onContinueAsGuest}
              className="mt-3 w-full rounded-2xl border border-night-700/70 bg-night-900/60 px-4 py-3.5 text-sm font-medium text-mist-100 transition hover:bg-night-850"
            >
              {tr(
                'Continue as guest — no account needed',
                'অতিথি হিসেবে চালিয়ে যান — অ্যাকাউন্ট লাগবে না',
              )}
            </button>
            <p className="mt-2 text-center text-xs leading-relaxed text-mist-500">
              {tr(
                'Guest: everything basic works. Saves stay on this device.',
                'অতিথি: মৌলিক সবই কাজ করে। সংরক্ষণ এই ডিভাইসেই থাকে।',
              )}
            </p>
          </>
        )}

        {onBackToGuest && (
          <button
            type="button"
            onClick={onBackToGuest}
            className="mt-3 w-full rounded-2xl px-4 py-2 text-sm font-medium text-mist-500 transition hover:text-mist-100"
          >
            {tr('Back to guest mode', 'অতিথি মোডে ফিরুন')}
          </button>
        )}

        <AppFooter className="mt-6 !pb-6" />

        <SafetyNote />
      </div>
    </div>
  );
}
