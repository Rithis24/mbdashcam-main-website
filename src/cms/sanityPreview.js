const PREVIEW_ACTIVE_KEY = 'mb_cms_preview_active';
const PREVIEW_SECRET_KEY = 'mb_cms_preview_secret';
const PREVIEW_ENDPOINT = '/.netlify/functions/sanity-preview';

let lastPreviewError = '';

function notifyPreviewChange() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('mb-preview-changed'));
  }
}

export function getLastPreviewError() {
  return lastPreviewError;
}

export function clearPreviewSession({ notify = true } = {}) {
  lastPreviewError = '';
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.removeItem(PREVIEW_ACTIVE_KEY);
    window.sessionStorage.removeItem(PREVIEW_SECRET_KEY);
  } catch {
    // Ignore storage unavailability
  }
  if (notify) {
    notifyPreviewChange();
  }
}

export function isPreviewModeActive() {
  if (typeof window === 'undefined') return false;
  try {
    return (
      window.sessionStorage.getItem(PREVIEW_ACTIVE_KEY) === '1' &&
      Boolean(window.sessionStorage.getItem(PREVIEW_SECRET_KEY))
    );
  } catch {
    return false;
  }
}

export function getPreviewSecret() {
  if (typeof window === 'undefined') return '';
  try {
    return window.sessionStorage.getItem(PREVIEW_SECRET_KEY) || '';
  } catch {
    return '';
  }
}

function stripPreviewQueryParam() {
  if (typeof window === 'undefined' || !window.history?.replaceState) return;
  try {
    const url = new URL(window.location.href);
    if (url.searchParams.has('preview')) {
      url.searchParams.delete('preview');
      window.history.replaceState({}, document.title, url.pathname + url.search + url.hash);
    }
  } catch {
    // Ignore malformed URL edge cases
  }
}

export async function initializeDraftPreviewFromUrl() {
  if (typeof window === 'undefined') return { active: false, error: '' };
  try {
    const url = new URL(window.location.href);
    const param = url.searchParams.get('preview');
    if (param === null) {
      return { active: isPreviewModeActive(), error: '' };
    }

    stripPreviewQueryParam();

    if (!param || param.trim().toLowerCase() === 'exit') {
      clearPreviewSession({ notify: true });
      return { active: false, error: '' };
    }

    const secret = param.trim();
    const res = await fetch(PREVIEW_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-preview-secret': secret
      },
      body: JSON.stringify({ action: 'verify' })
    });

    if (!res.ok) {
      let msg = 'Invalid preview link or server preview token not configured.';
      try {
        const body = await res.json();
        if (body?.error) msg = body.error;
      } catch {
        // Ignore parse error
      }
      clearPreviewSession({ notify: true });
      lastPreviewError = msg;
      notifyPreviewChange();
      return { active: false, error: msg };
    }

    window.sessionStorage.setItem(PREVIEW_SECRET_KEY, secret);
    window.sessionStorage.setItem(PREVIEW_ACTIVE_KEY, '1');
    lastPreviewError = '';
    notifyPreviewChange();
    return { active: true, error: '' };
  } catch {
    clearPreviewSession({ notify: false });
    lastPreviewError = 'Draft preview endpoint could not be reached. Showing published content.';
    notifyPreviewChange();
    return { active: false, error: lastPreviewError };
  }
}

export async function fetchPreviewResource(resource, params = {}) {
  if (!resource || !isPreviewModeActive()) return null;
  const secret = getPreviewSecret();
  if (!secret) return null;

  try {
    const res = await fetch(PREVIEW_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-preview-secret': secret
      },
      body: JSON.stringify({
        action: 'fetch',
        resource,
        params
      })
    });

    if (res.status === 401 || res.status === 503) {
      clearPreviewSession({ notify: true });
      return null;
    }

    if (!res.ok) {
      return null;
    }

    const json = await res.json();
    return json && 'data' in json ? json.data : null;
  } catch {
    return null;
  }
}
