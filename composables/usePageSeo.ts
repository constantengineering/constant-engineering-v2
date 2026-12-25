export const SITE_BRAND = 'Constant Engineering'

interface PageSeo {
  /** Page-specific part of the title; " | Constant Engineering" is appended unless fullTitle is set. */
  title: string
  /** Use the title exactly as given (the home page leads with the brand). */
  fullTitle?: boolean
  description: string
  /** Absolute or root-relative image for link previews. Defaults to /og-image.jpg (set in app.vue). */
  image?: string
  noindex?: boolean
  /** Canonical path when it differs from the requested one (e.g. a product reached by an old URL). */
  canonicalPath?: string
}

/** Title, description and link-preview tags for one page. Site-wide defaults live in app.vue. */
export function usePageSeo({ title, description, image, noindex, canonicalPath, fullTitle: exact }: PageSeo) {
  const site = useSiteConfig()
  const fullTitle = exact ? title : `${title} | ${SITE_BRAND}`
  if (exact) useHead({ titleTemplate: '%s' })

  useSeoMeta({
    title,
    description,
    ogTitle: fullTitle,
    ogDescription: description,
    twitterTitle: fullTitle,
    twitterDescription: description,
    ...(image ? { ogImage: new URL(image, site.url).href, twitterImage: new URL(image, site.url).href, ogImageAlt: title } : {}),
    ...(noindex ? { robots: 'noindex, follow' } : {}),
    ...(canonicalPath ? { ogUrl: new URL(canonicalPath, site.url).href } : {})
  })

  if (canonicalPath) {
    useHead({ link: [{ key: 'canonical', rel: 'canonical', href: new URL(canonicalPath, site.url).href }] })
  }
}
