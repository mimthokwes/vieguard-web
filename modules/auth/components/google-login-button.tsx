'use client';

import React, { useCallback, useEffect, useRef, useState, useTransition } from 'react';
import Script from 'next/script';
import { Loader2 } from 'lucide-react';
import { googleLoginAction } from '../actions';

interface GoogleLoginButtonProps {
  next?: string;
  label?: string;
}

interface GoogleAccountsId {
  initialize: (config: {
    client_id: string;
    callback: (response: { credential?: string }) => void;
    auto_select?: boolean;
    cancel_on_tap_outside?: boolean;
  }) => void;
  renderButton: (
    parent: HTMLElement,
    options: {
      type?: 'standard' | 'icon';
      theme?: 'outline' | 'filled_blue' | 'filled_black';
      size?: 'large' | 'medium' | 'small';
      width?: number;
      text?: 'signin_with' | 'signup_with' | 'continue_with' | 'signin';
      shape?: 'rectangular' | 'pill' | 'circle' | 'square';
      logo_alignment?: 'left' | 'center';
    }
  ) => void;
  prompt: (notification?: unknown) => void;
}

declare global {
  interface Window {
    google?: {
      accounts: {
        id: GoogleAccountsId;
      };
    };
  }
}

const GSI_MIN_WIDTH = 200;
const GSI_MAX_WIDTH = 400;

function clampButtonWidth(rawWidth: number): number {
  return Math.min(GSI_MAX_WIDTH, Math.max(GSI_MIN_WIDTH, Math.floor(rawWidth)));
}

export function GoogleLoginButton({ next, label = 'Lanjutkan dengan Google' }: GoogleLoginButtonProps) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string>('');
  const [scriptReady, setScriptReady] = useState(false);
  const [scriptError, setScriptError] = useState(false);
  const [buttonRendered, setButtonRendered] = useState(false);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonContainerRef = useRef<HTMLDivElement>(null);
  const renderedWidthRef = useRef<number>(0);
  const initializedRef = useRef<boolean>(false);

  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || '';

  const handleCredentialResponse = useCallback(
    (response: { credential?: string }) => {
      if (!response.credential) {
        setError('Gagal menerima kredensial dari Google.');
        return;
      }

      startTransition(async () => {
        setError('');
        try {
          const result = await googleLoginAction(response.credential!, next);
          if (result?.error) {
            setError(result.error);
          }
        } catch (err: unknown) {
          const errObj = err as { message?: string; digest?: string };
          // Next.js redirect throws a special internal error (NEXT_REDIRECT), do not catch it as error
          if (errObj?.message !== 'NEXT_REDIRECT' && !errObj?.digest?.startsWith('NEXT_REDIRECT')) {
            setError(errObj?.message || 'Login dengan Google gagal.');
          }
        }
      });
    },
    [next]
  );

  const callbackRef = useRef(handleCredentialResponse);
  useEffect(() => {
    callbackRef.current = handleCredentialResponse;
  }, [handleCredentialResponse]);

  const ensureInitialized = useCallback(
    (gsi: GoogleAccountsId) => {
      if (initializedRef.current || !clientId) return;
      gsi.initialize({
        client_id: clientId,
        callback: (response) => callbackRef.current(response),
        auto_select: false,
        cancel_on_tap_outside: true,
      });
      initializedRef.current = true;
    },
    [clientId]
  );

  // Detect if Google script was already loaded during previous client-side navigation
  useEffect(() => {
    if (typeof window !== 'undefined' && window.google?.accounts?.id) {
      setScriptReady(true);
    }
  }, []);

  const buttonText = label.toLowerCase().includes('daftar') ? 'signup_with' : 'continue_with';

  const renderGoogleButton = useCallback(() => {
    const wrapper = wrapperRef.current;
    const container = buttonContainerRef.current;
    const gsi = typeof window !== 'undefined' ? window.google?.accounts?.id : undefined;

    if (!scriptReady || !clientId || !gsi || !wrapper || !container) return;

    const rawWidth = wrapper.getBoundingClientRect().width;
    if (rawWidth < 50) return;

    const targetWidth = clampButtonWidth(rawWidth);

    try {
      ensureInitialized(gsi);

      if (renderedWidthRef.current !== targetWidth || container.childElementCount === 0) {
        container.innerHTML = '';
        gsi.renderButton(container, {
          type: 'standard',
          theme: 'outline',
          size: 'large',
          width: targetWidth,
          text: buttonText,
          shape: 'rectangular',
          logo_alignment: 'center',
        });
        renderedWidthRef.current = targetWidth;
        setButtonRendered(true);
      }
    } catch (err) {
      console.error('Google Sign-In initialization error:', err);
    }
  }, [scriptReady, clientId, ensureInitialized, buttonText]);

  useEffect(() => {
    renderGoogleButton();

    const wrapper = wrapperRef.current;
    if (!wrapper || typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver(() => {
      renderGoogleButton();
    });
    observer.observe(wrapper);

    return () => observer.disconnect();
  }, [renderGoogleButton]);

  const handleCustomClick = () => {
    if (!clientId) {
      setError('Login dengan Google belum dikonfigurasi.');
      return;
    }
    if (scriptError) {
      setError('Layanan Google Sign-In gagal dimuat. Periksa koneksi atau pemblokir iklan Anda.');
      return;
    }
    const gsi = typeof window !== 'undefined' ? window.google?.accounts?.id : undefined;
    if (gsi) {
      ensureInitialized(gsi);
      gsi.prompt();
    } else {
      setError('Layanan Google Sign-In sedang dimuat, silakan coba sesaat lagi.');
    }
  };

  return (
    <div className="w-full">
      <Script
        src="https://accounts.google.com/gsi/client"
        strategy="afterInteractive"
        onReady={() => {
          setScriptError(false);
          setScriptReady(true);
        }}
        onError={() => setScriptError(true)}
      />

      {error && <div className="mb-3 rounded-xl border border-danger/20 bg-danger-bg p-3 text-xs text-danger">{error}</div>}

      {isPending && (
        <div className="flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-line bg-surface text-sm font-semibold text-ink shadow-soft">
          <Loader2 className="size-4 animate-spin text-primary" />
          <span>Menghubungkan akun Google...</span>
        </div>
      )}

      <div ref={wrapperRef} className={isPending ? 'hidden' : 'w-full'}>
        {/* Official Google Rendered Button */}
        <div
          ref={buttonContainerRef}
          className={buttonRendered ? 'flex w-full justify-center min-h-[40px]' : 'pointer-events-none h-0 overflow-hidden opacity-0'}
        />

        {/* Fallback button while Google script loads, is blocked, or client ID is missing */}
        {!buttonRendered && (
          <button
            type="button"
            onClick={handleCustomClick}
            className="flex h-10 w-full items-center justify-center gap-3 rounded-lg border border-line bg-surface px-4 text-sm font-semibold text-ink shadow-soft transition-colors hover:bg-beige-soft active:scale-[0.99]"
          >
            <GoogleIcon />
            <span>{label}</span>
          </button>
        )}
      </div>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg className="size-4 shrink-0" viewBox="0 0 24 24">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
      />
    </svg>
  );
}
