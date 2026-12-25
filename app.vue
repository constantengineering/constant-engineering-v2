<template>
  <div class="min-h-screen bg-white flex flex-col overflow-x-hidden pb-[calc(4.25rem+env(safe-area-inset-bottom))] sm:pb-0">
    <Navbar />
    <main 
      class="flex-1 transition-all duration-300 w-full overflow-x-hidden pt-14 sm:pt-16"
      :class="[{ 'blur-md': megaMenuOpen }]"
      :style="{ filter: megaMenuOpen ? 'blur(8px)' : 'none', transition: 'filter 0.3s ease' }"
    >
      <NuxtPage :key="$route.fullPath" />
    </main>
    <Footer 
      :class="{ 'blur-md': megaMenuOpen }"
      :style="{ filter: megaMenuOpen ? 'blur(8px)' : 'none', transition: 'filter 0.3s ease' }"
    />
    <MobileContactBar />
    <EngineeringAssistant />
    <CookieConsent />
  </div>
</template>

<script setup>
import { computed, inject, ref } from 'vue'

const megaMenuOpen = inject('megaMenuOpen', ref(false))

// Site-wide SEO defaults. Pages set their own title and description with usePageSeo().
const route = useRoute()
const site = useSiteConfig()
const canonicalUrl = computed(() => new URL(route.path, site.url).href)
const defaultImage = new URL('/og-image.jpg', site.url).href

const business = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Constant Engineering plc',
  description: site.description,
  url: site.url,
  logo: new URL('/Constant-logo.png', site.url).href,
  image: defaultImage,
  telephone: '+251924909098',
  email: 'info@constanteng.com',
  foundingDate: '2017',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'KKare Building, Mozambique Street, Mexico Area',
    addressLocality: 'Addis Ababa',
    addressCountry: 'ET'
  },
  hasMap: 'https://maps.app.goo.gl/FFS3Wvaz4BxTKAje8',
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:30',
      closes: '17:30'
    }
  ],
  sameAs: [
    'https://www.facebook.com/profile.php?id=61580414953060',
    'https://www.linkedin.com/company/constant-engineering/',
    'https://t.me/constantENGINEERING'
  ]
}

useHead({
  titleTemplate: (title) => (title ? `${title} | ${SITE_BRAND}` : `${SITE_BRAND} plc`),
  link: [{ key: 'canonical', rel: 'canonical', href: canonicalUrl }],
  script: [{ key: 'ld-business', type: 'application/ld+json', innerHTML: JSON.stringify(business) }]
})

useSeoMeta({
  ogSiteName: SITE_BRAND,
  ogType: 'website',
  ogLocale: 'en_US',
  ogUrl: canonicalUrl,
  ogImage: defaultImage,
  ogImageAlt: 'Constant Engineering: electromechanical engineering for Ethiopian industry',
  twitterCard: 'summary_large_image',
  twitterImage: defaultImage
})
</script>
