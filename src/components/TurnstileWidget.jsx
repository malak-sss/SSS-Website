import { useEffect, useRef, useState } from 'react';

const TURNSTILE_SCRIPT_ID = 'cloudflare-turnstile-script';
const TURNSTILE_ONLOAD_CALLBACK = '__sssTurnstileLoaded';
const TEST_SITE_KEY = '1x00000000000000000000AA';
let turnstileLoadPromise;

function loadTurnstile() {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (turnstileLoadPromise) return turnstileLoadPromise;

  turnstileLoadPromise = new Promise((resolve, reject) => {
    window[TURNSTILE_ONLOAD_CALLBACK] = () => {
      if (window.turnstile) resolve(window.turnstile);
      else reject(new Error('Turnstile did not initialize.'));
    };

    const existingScript = document.getElementById(TURNSTILE_SCRIPT_ID);
    if (existingScript) return;

    const script = document.createElement('script');
    script.id = TURNSTILE_SCRIPT_ID;
    script.src = `https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=${TURNSTILE_ONLOAD_CALLBACK}`;
    script.async = true;
    script.defer = true;
    script.addEventListener('error', () => {
      turnstileLoadPromise = undefined;
      reject(new Error('Turnstile could not be loaded.'));
    }, { once: true });
    document.head.appendChild(script);
  });

  return turnstileLoadPromise;
}

export default function TurnstileWidget({ onTokenChange, onStatusChange, resetSignal = 0 }) {
  const containerRef = useRef(null);
  const widgetIdRef = useRef(null);
  const onTokenChangeRef = useRef(onTokenChange);
  const onStatusChangeRef = useRef(onStatusChange);
  const [theme, setTheme] = useState('dark');
  const [status, setStatus] = useState('loading');
  const [size, setSize] = useState('flexible');
  // The Cloudflare test key is safe only in a local development build. A deployed
  // site must receive its own public key at build time, never the test widget.
  const siteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY
    || (import.meta.env.DEV ? TEST_SITE_KEY : null);

  useEffect(() => {
    // Turnstile's flexible widget needs 300px; narrow forms use its compact
    // variant rather than clipping or scaling the verification control.
    const observer = new ResizeObserver(([entry]) => {
      setSize(entry.contentRect.width < 300 ? 'compact' : 'flexible');
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const reportStatus = (nextStatus) => {
    setStatus(nextStatus);
    onStatusChangeRef.current?.(nextStatus);
  };

  useEffect(() => {
    onTokenChangeRef.current = onTokenChange;
  }, [onTokenChange]);

  useEffect(() => {
    onStatusChangeRef.current = onStatusChange;
  }, [onStatusChange]);

  useEffect(() => {
    const root = document.documentElement;
    const syncTheme = () => setTheme(root.dataset.theme === 'light' ? 'light' : 'dark');
    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let cancelled = false;
    reportStatus('loading');

    if (!siteKey) {
      onTokenChangeRef.current('');
      reportStatus('error');
      return undefined;
    }

    loadTurnstile()
      .then((turnstile) => {
        if (cancelled || !containerRef.current) return;
        onTokenChangeRef.current('');
        reportStatus('ready');
        widgetIdRef.current = turnstile.render(containerRef.current, {
          sitekey: siteKey,
          action: 'contact',
          theme,
          size,
          // Leave verification out of the form layout. Cloudflare presents a
          // challenge only when it needs interaction from the visitor.
          appearance: 'interaction-only',
          callback: (token) => {
            onTokenChangeRef.current(token);
            reportStatus('verified');
          },
          'expired-callback': () => {
            onTokenChangeRef.current('');
            reportStatus('ready');
          },
          'timeout-callback': () => {
            onTokenChangeRef.current('');
            reportStatus('ready');
          },
          'error-callback': () => {
            onTokenChangeRef.current('');
            reportStatus('error');
            return true;
          },
        });

        const initialToken = containerRef.current.querySelector(
          'input[name="cf-turnstile-response"]',
        )?.value;
        if (initialToken) {
          onTokenChangeRef.current(initialToken);
          reportStatus('verified');
        }
      })
      .catch(() => {
        onTokenChangeRef.current('');
        reportStatus('error');
      });

    return () => {
      cancelled = true;
      if (window.turnstile && widgetIdRef.current !== null) {
        window.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, [siteKey, theme, size]);

  useEffect(() => {
    if (resetSignal > 0 && window.turnstile && widgetIdRef.current !== null) {
      onTokenChangeRef.current('');
      window.turnstile.reset(widgetIdRef.current);
    }
  }, [resetSignal]);

  return (
    <div className="contact-security-check">
      <div ref={containerRef} aria-label="Security verification" />
      {status === 'error' && (
        <p className="contact-security-status is-error" role="status" aria-live="polite">
          Security check could not load. Check your connection or content blocker.
        </p>
      )}
    </div>
  );
}
