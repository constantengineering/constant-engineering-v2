<template>
  <!-- Phones only: WhatsApp and Call always one tap away. app.vue pads the page so this never covers content. -->
  <div
    class="fixed inset-x-0 bottom-0 z-[55] border-t border-slate-200 bg-white/95 px-3 pt-2.5 backdrop-blur sm:hidden"
    style="padding-bottom: max(0.625rem, env(safe-area-inset-bottom))"
  >
    <div class="flex gap-2 pr-[68px]">
      <a
        :href="whatsappUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] text-base font-semibold text-white shadow-md shadow-[#25D366]/25 active:bg-[#20BD5A]"
      >
        <Icon name="simple-icons:whatsapp" class="h-5 w-5 shrink-0" />
        WhatsApp
      </a>
      <a
        :href="phoneUrl"
        class="flex h-12 items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-5 text-base font-semibold text-slate-900 active:bg-slate-50"
      >
        <Icon name="heroicons:phone" class="h-5 w-5 shrink-0" />
        Call
      </a>
    </div>
  </div>
</template>

<script setup>
const config = useRuntimeConfig()
const whatsappUrl = `https://wa.me/${config.public.whatsappNumber}?text=${encodeURIComponent("Hello, I'd like to talk to sales about a project")}`
const phoneUrl = `tel:${String(config.public.supportPhone).replace(/[^\d+]/g, '')}`
</script>
