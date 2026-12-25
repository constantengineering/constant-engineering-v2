<template>
  <section id="products" class="py-24 lg:py-28 bg-white scroll-mt-20">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <h2
        v-motion
        :initial="{ opacity: 0, y: 10 }"
        :visible="{ opacity: 1, y: 0 }"
        class="text-center text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 mb-12 lg:mb-16"
      >
        Our <span class="text-primary">Solutions</span>
      </h2>

      <div class="grid gap-6 md:grid-cols-2 lg:gap-8">
        <article
          v-for="(item, index) in solutions"
          :key="item.name"
          v-motion
          :initial="{ opacity: 0, y: 24 }"
          :visible="{ opacity: 1, y: 0 }"
          :delay="(index % 2) * 80"
          class="group relative flex flex-col overflow-hidden rounded-[2rem] sm:rounded-[2.5rem]"
          :class="[item.bg, index === solutions.length - 1 && solutions.length % 2 ? 'md:col-span-2 md:flex-row' : '']"
        >
          <!-- Text -->
          <div
            class="relative z-10 p-7 sm:p-9"
            :class="index === solutions.length - 1 && solutions.length % 2 ? 'md:w-1/2 md:pb-10' : ''"
          >
            <div class="flex items-start justify-between gap-4">
              <h3 class="text-2xl sm:text-[1.75rem] font-bold leading-tight tracking-tight text-slate-900">
                {{ item.name }}
              </h3>
              <NuxtLink
                :to="`/products/${item.links[0].id}`"
                class="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/60 px-4 py-2 text-sm font-medium text-slate-900 backdrop-blur transition-colors hover:bg-white"
                :aria-label="`Explore ${item.name}`"
              >
                Explore
                <Icon name="heroicons:arrow-up-right" class="h-3.5 w-3.5" />
              </NuxtLink>
            </div>

            <ul class="mt-5 space-y-1.5 border-l border-slate-900/15 pl-4">
              <li v-for="point in item.points" :key="point" class="relative text-[15px] leading-snug text-slate-700">
                <span class="absolute -left-[1.29rem] top-[0.45rem] h-2 w-2 rounded-full border border-slate-900/40" :class="item.bg" aria-hidden="true"></span>
                {{ point }}
              </li>
            </ul>

            <div v-if="item.links.length > 1" class="mt-4 flex flex-wrap gap-x-5 gap-y-1">
              <NuxtLink
                v-for="link in item.links"
                :key="link.id"
                :to="`/products/${link.id}`"
                class="text-sm font-semibold text-slate-900 underline decoration-slate-900/30 underline-offset-4 hover:decoration-slate-900"
              >
                {{ link.label }}
              </NuxtLink>
            </div>
          </div>

          <!-- Photo, set into the bottom-right corner -->
          <div
            class="mt-auto pl-7 sm:pl-9"
            :class="index === solutions.length - 1 && solutions.length % 2 ? 'md:w-1/2 md:pt-9' : ''"
          >
            <div class="h-56 sm:h-64 overflow-hidden rounded-tl-[1.5rem] bg-white">
              <img
                :src="item.image"
                :alt="item.name"
                loading="lazy"
                class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </article>
      </div>

      <div class="mt-14 flex items-center justify-center gap-5">
        <span class="h-px w-12 bg-slate-300" aria-hidden="true"></span>
        <NuxtLink to="/products" class="text-xl sm:text-2xl font-medium text-slate-800 hover:text-primary transition-colors">
          See all products
        </NuxtLink>
        <span class="h-px w-12 bg-slate-300" aria-hidden="true"></span>
      </div>
    </div>
  </section>
</template>

<script setup>
// Home page solution areas, in the agreed order. Each card links to its product page(s).
const solutions = [
  {
    name: 'Industrial Power Solutions',
    bg: 'bg-[#fde4df]',
    image: '/products/diesel-generator.jpg',
    points: ['Diesel generators from 10 KVA to 2000 KVA', 'Open and silent (canopy) types', 'Perkins and Cummins engines'],
    links: [{ id: 'diesel-generator-systems', label: 'Generators' }]
  },
  {
    name: 'Automation & Control',
    bg: 'bg-[#e0e9f4]',
    image: '/products/automation.jpg',
    points: ['PLC and automation systems', 'Control panels and motor control centres', 'Schneider, ABB, Siemens, Mitsubishi'],
    links: [{ id: 'industrial-automation', label: 'Automation' }]
  },
  {
    name: 'Energy & Solar Solutions',
    bg: 'bg-[#fbefcf]',
    image: '/products/solar.jpg',
    points: ['On-grid, off-grid and hybrid systems', 'Inverters and battery banks', 'Energy analysis and system design'],
    links: [{ id: 'solar-hybrid-energy', label: 'Solar' }]
  },
  {
    name: 'Power Quality & Electrical Distribution',
    bg: 'bg-[#e9e4f3]',
    image: '/products/power-quality-protection.png',
    points: ['UPS systems and voltage stabilisers', 'Surge protection and harmonic filters', 'Cables, breakers, panels and switchgear'],
    links: [
      { id: 'power-quality-protection', label: 'Power quality' },
      { id: 'electrical-distribution', label: 'Electrical distribution' }
    ]
  },
  {
    name: 'HVAC & Cooling',
    bg: 'bg-[#dff0ec]',
    image: '/products/havc.png',
    points: ['Split, cassette, ducted and VRF systems', 'Chillers, cold rooms and refrigeration', 'Data centre and commercial cooling'],
    links: [{ id: 'hvac-cooling-systems', label: 'HVAC' }]
  },
  {
    name: 'Pumping Systems',
    bg: 'bg-[#dcecf7]',
    image: '/products/pumping-solutions.png',
    points: ['Submersible, surface and booster pumps', 'Solar-powered pumping', 'Control panels and maintenance'],
    links: [{ id: 'pumping-solutions', label: 'Pumps' }]
  },
  {
    name: 'Metal Engineering & Fabrication',
    bg: 'bg-[#efe8df]',
    image: '/products/metal-engineering.png',
    points: ['Steel structures and warehouses', 'Fuel and industrial storage tanks', 'Lighting poles and stainless steel work'],
    links: [{ id: 'metal-engineering', label: 'Fabrication' }]
  }
]
</script>
