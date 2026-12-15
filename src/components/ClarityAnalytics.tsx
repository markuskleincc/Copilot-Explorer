import { useEffect } from 'react';

type ClarityEventProperties = Record<string, string | boolean>;

declare global {
  interface Window {
    clarity?: (
      action: string,
      ...args: Array<string | ClarityEventProperties>
    ) => void;
  }
}

const CLARITY_SCRIPT_ID = 'ms-clarity-analytics';

/**
 * Sendet ein datensparsames Custom Event an Microsoft Clarity.
 * Fällt sicher auf Noop zurück, wenn Clarity nicht geladen ist (z. B. in Dev/Test).
 */
export function trackEvent(
  eventName: string,
  properties?: ClarityEventProperties
): void {
  try {
    if (typeof window === 'undefined' || typeof window.clarity !== 'function') {
      return;
    }
    if (properties) {
      window.clarity('event', eventName, properties);
    } else {
      window.clarity('event', eventName);
    }
  } catch {
    // Bewusster Noop-Fallback: Analytics darf UI-Flows niemals blockieren
  }
}

export function ClarityAnalytics() {
  useEffect(() => {
    const projectId = import.meta.env.VITE_CLARITY_PROJECT_ID?.trim();
    const isProductionBuild =
      import.meta.env.PROD && import.meta.env.MODE !== 'test';

    if (!isProductionBuild || typeof projectId !== 'string' || !projectId) {
      return;
    }

    if (
      document.getElementById(CLARITY_SCRIPT_ID) ||
      document.querySelector('script[src*="clarity.ms/tag/"]')
    ) {
      return;
    }

    try {
      const clarityWindow = window as Window & {
        clarity?: ((...args: unknown[]) => void) & { q?: unknown[] };
      };

      clarityWindow.clarity =
        clarityWindow.clarity ||
        function (...args: unknown[]) {
          (clarityWindow.clarity!.q = clarityWindow.clarity!.q || []).push(args);
        };

      const script = document.createElement('script');
      script.id = CLARITY_SCRIPT_ID;
      script.async = true;
      script.src = `https://www.clarity.ms/tag/${encodeURIComponent(projectId)}`;
      const firstScript = document.getElementsByTagName('script')[0];
      if (firstScript?.parentNode) {
        firstScript.parentNode.insertBefore(script, firstScript);
      } else {
        document.head.appendChild(script);
      }
    } catch {
      // Stiller Fallback, falls Skript-Injektion durch CSP blockiert wird
    }
  }, []);

  return null;
}
