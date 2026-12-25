/**
 * Cookie consent for Google Analytics, using Google Consent Mode v2.
 *
 * The GA tag in nuxt.config.ts starts with analytics_storage "denied" (no GA cookies) unless an
 * earlier visit stored consent under STORAGE_KEY. This composable shows the banner, stores the
 * visitor's choice in localStorage (not a cookie) and sends gtag('consent', 'update', ...).
 * Advertising signals stay denied: the site does not use Google Ads.
 *
 * Keep STORAGE_KEY and VERSION in step with the consent-default script in nuxt.config.ts.
 * Bump VERSION when the categories change, so every visitor is asked again.
 */
export const CONSENT_STORAGE_KEY = 'ce-cookie-consent'
export const CONSENT_VERSION = 1

export interface CookieConsent {
  analytics: boolean
}

function readStored(): CookieConsent | null {
  try {
    const raw = JSON.parse(localStorage.getItem(CONSENT_STORAGE_KEY) ?? 'null')
    return raw && raw.v === CONSENT_VERSION ? { analytics: raw.analytics === true } : null
  } catch {
    return null
  }
}

/** Removes the GA cookies (_ga, _ga_*) from this site's domain after consent is withdrawn. */
function clearAnalyticsCookies() {
  const names = document.cookie
    .split(';')
    .map((c) => c.split('=')[0].trim())
    .filter((n) => n === '_ga' || n.startsWith('_ga_'))
  const host = location.hostname
  const domains = ['', `; domain=${host}`, `; domain=.${host.split('.').slice(-2).join('.')}`]
  for (const name of names) {
    for (const domain of domains) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`
    }
  }
}

export function useCookieConsent() {
  // shared across the banner, the footer link and the cookie policy page
  const consent = useState<CookieConsent | null>('cookie-consent', () => null)
  const ready = useState('cookie-consent-ready', () => false)
  const preferencesOpen = useState('cookie-preferences-open', () => false)

  /** Reads the stored choice once, on the client. */
  function init() {
    if (import.meta.server || ready.value) return
    consent.value = readStored()
    ready.value = true
  }

  function save(choice: CookieConsent) {
    consent.value = choice
    try {
      localStorage.setItem(
        CONSENT_STORAGE_KEY,
        JSON.stringify({ v: CONSENT_VERSION, analytics: choice.analytics, at: new Date().toISOString() })
      )
    } catch {
      /* storage blocked: the choice applies to this visit only */
    }
    // GA is only present in production builds (see nuxt.config.ts)
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', { analytics_storage: choice.analytics ? 'granted' : 'denied' })
    }
    if (!choice.analytics) clearAnalyticsCookies()
    preferencesOpen.value = false
  }

  return {
    consent: readonly(consent),
    ready: readonly(ready),
    preferencesOpen,
    /** true once the visitor has chosen, so the banner is hidden */
    decided: computed(() => consent.value !== null),
    init,
    acceptAll: () => save({ analytics: true }),
    rejectAll: () => save({ analytics: false }),
    save,
    openPreferences: () => {
      preferencesOpen.value = true
    },
    closePreferences: () => {
      preferencesOpen.value = false
    },
  }
}
