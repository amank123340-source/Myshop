/**
 * Safe Storage & Browser Resilience Utilities
 * - Prevents White Screen / Unhandled Exceptions from corrupted localStorage/sessionStorage
 * - Graceful fallback in incognito / restricted quota browser modes
 * - Robust clipboard copy with multi-tier fallback
 */

export const safeStorage = {
  get<T>(key: string, defaultValue: T): T {
    try {
      if (typeof window === 'undefined' || !window.localStorage) {
        return defaultValue;
      }
      const raw = window.localStorage.getItem(key);
      if (raw === null || raw === undefined || raw === '') {
        return defaultValue;
      }
      const parsed = JSON.parse(raw);
      return parsed !== undefined && parsed !== null ? parsed : defaultValue;
    } catch (err) {
      console.warn(`[safeStorage] Error reading key "${key}":`, err);
      return defaultValue;
    }
  },

  set<T>(key: string, value: T): boolean {
    try {
      if (typeof window === 'undefined' || !window.localStorage) {
        return false;
      }
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (err) {
      console.warn(`[safeStorage] Error saving key "${key}":`, err);
      return false;
    }
  },

  remove(key: string): boolean {
    try {
      if (typeof window === 'undefined' || !window.localStorage) {
        return false;
      }
      window.localStorage.removeItem(key);
      return true;
    } catch (err) {
      console.warn(`[safeStorage] Error removing key "${key}":`, err);
      return false;
    }
  },

  getSession<T>(key: string, defaultValue: T): T {
    try {
      if (typeof window === 'undefined' || !window.sessionStorage) {
        return defaultValue;
      }
      const raw = window.sessionStorage.getItem(key);
      if (raw === null || raw === undefined || raw === '') {
        return defaultValue;
      }
      const parsed = JSON.parse(raw);
      return parsed !== undefined && parsed !== null ? parsed : defaultValue;
    } catch (err) {
      console.warn(`[safeStorage] Error reading session key "${key}":`, err);
      return defaultValue;
    }
  },

  setSession<T>(key: string, value: T): boolean {
    try {
      if (typeof window === 'undefined' || !window.sessionStorage) {
        return false;
      }
      window.sessionStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (err) {
      console.warn(`[safeStorage] Error saving session key "${key}":`, err);
      return false;
    }
  },

  removeSession(key: string): boolean {
    try {
      if (typeof window === 'undefined' || !window.sessionStorage) {
        return false;
      }
      window.sessionStorage.removeItem(key);
      return true;
    } catch (err) {
      console.warn(`[safeStorage] Error removing session key "${key}":`, err);
      return false;
    }
  }
};

/**
 * High-reliability copy-to-clipboard function
 * Uses modern Clipboard API with robust textarea fallback for iframe & restricted environments
 */
export async function safeCopy(text: string): Promise<boolean> {
  if (!text) return false;
  
  try {
    if (navigator?.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (clipboardErr) {
    console.warn('[safeCopy] Clipboard API failed, attempting execCommand fallback:', clipboardErr);
  }

  // Fallback using temporary textarea
  try {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    const successful = document.execCommand('copy');
    document.body.removeChild(textArea);
    return successful;
  } catch (execErr) {
    console.error('[safeCopy] Fallback copy failed:', execErr);
    return false;
  }
}

/**
 * Safe smooth scrolling that prevents unhandled DOM element not found errors
 */
export function safeScrollTo(elementIdOrPosition?: string | number): void {
  try {
    if (typeof window === 'undefined') return;

    if (typeof elementIdOrPosition === 'number') {
      window.scrollTo({ top: elementIdOrPosition, behavior: 'smooth' });
    } else if (typeof elementIdOrPosition === 'string') {
      const el = document.getElementById(elementIdOrPosition);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  } catch (err) {
    console.warn('[safeScrollTo] Scroll operation failed:', err);
  }
}
