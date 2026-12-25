<template>
  <section class="bg-white py-20 sm:py-28">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div
        v-motion
        :initial="{ opacity: 0, y: 16 }"
        :visible="{ opacity: 1, y: 0 }"
        class="grid gap-10 rounded-[2rem] bg-[#f6f3ef] p-7 sm:rounded-[2.5rem] sm:p-12 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-16 lg:p-16"
      >
        <!-- Message -->
        <div>
          <p class="inline-flex items-center gap-2 text-sm font-semibold text-primary">
            <span class="h-2 w-2 rounded-full bg-primary" aria-hidden="true"></span>
            Get in touch
          </p>
          <h2 class="mt-5 text-4xl sm:text-5xl font-bold leading-[1.08] tracking-tight">
            <span class="block text-slate-900">{{ lead }}</span>
            <span class="block text-slate-400">{{ emphasis }}</span>
          </h2>
          <p class="mt-5 max-w-md text-base sm:text-lg leading-relaxed text-slate-600">
            {{ text }}
          </p>
          <component
            :is="primary.href ? 'a' : NuxtLink"
            v-bind="primary.href ? { href: primary.href, target: '_blank', rel: 'noopener noreferrer' } : { to: primary.to }"
            class="group mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-primary-600"
          >
            {{ primary.label }}
            <Icon name="heroicons:arrow-right" class="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
          </component>
        </div>

        <!-- Ways to reach us -->
        <ul class="grid gap-3">
          <li v-for="item in channels" :key="item.label">
            <a
              :href="item.href"
              :target="item.external ? '_blank' : undefined"
              :rel="item.external ? 'noopener noreferrer' : undefined"
              class="group flex items-center gap-4 rounded-2xl bg-white p-4 sm:p-5 shadow-sm ring-1 ring-slate-900/5 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <span class="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl" :class="item.iconBg">
                <Icon :name="item.icon" class="h-6 w-6" :class="item.iconColor" />
              </span>
              <span class="min-w-0 flex-1">
                <span class="block text-sm text-slate-500">{{ item.label }}</span>
                <span class="block truncate text-base sm:text-lg font-semibold text-slate-900">{{ item.value }}</span>
              </span>
              <Icon name="heroicons:arrow-up-right" class="h-5 w-5 flex-shrink-0 text-slate-400 transition-colors group-hover:text-primary" />
            </a>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup>
// Closing call to action shared by the home, about and product pages:
// a two-tone headline with one main action, and direct ways to reach the team.
const props = defineProps({
  lead: { type: String, required: true },
  emphasis: { type: String, required: true },
  text: {
    type: String,
    default: 'Tell us about your site and our engineers will recommend the right system. We reply Monday to Friday, 8:30–17:30.'
  },
  /** { label, to } for a page on the site, or { label, href } for an outside link */
  primary: { type: Object, default: () => ({ label: 'Request a quote', to: '/contact' }) },
  whatsappMessage: { type: String, default: "Hello, I'd like to discuss a project" }
})

const NuxtLink = resolveComponent('NuxtLink')
const config = useRuntimeConfig()
const phone = String(config.public.supportPhone)

const channels = computed(() => [
  {
    label: 'WhatsApp',
    value: phone,
    href: `https://wa.me/${config.public.whatsappNumber}?text=${encodeURIComponent(props.whatsappMessage)}`,
    external: true,
    icon: 'simple-icons:whatsapp',
    iconBg: 'bg-[#25D366]/10',
    iconColor: 'text-[#1fa855]'
  },
  {
    label: 'Call us',
    value: phone,
    href: `tel:${phone.replace(/[^\d+]/g, '')}`,
    icon: 'heroicons:phone',
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary'
  },
  {
    label: 'Email',
    value: 'info@constanteng.com',
    href: 'mailto:info@constanteng.com',
    icon: 'heroicons:envelope',
    iconBg: 'bg-slate-900/5',
    iconColor: 'text-slate-700'
  }
])
</script>
