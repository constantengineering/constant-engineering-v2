<template>
  <Transition
    enter-active-class="transition duration-500 ease-out"
    enter-from-class="opacity-0 translate-y-6"
    leave-active-class="transition duration-200 ease-in"
    leave-to-class="opacity-0 translate-y-6"
  >
    <!-- One card: the first-visit banner, which expands in place to show the choices.
         "Cookie settings" in the footer opens it expanded. -->
    <section
      v-if="ready && (!decided || preferencesOpen)"
      ref="card"
      aria-labelledby="cc-title"
      class="fixed inset-x-3 bottom-3 z-[80] max-h-[calc(100vh-1.5rem)] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl shadow-slate-900/20 sm:inset-x-auto sm:bottom-6 sm:left-6 sm:w-[540px] sm:p-7"
      @keydown.esc="onEscape"
    >
      <div class="flex items-start justify-between gap-4">
        <h2 id="cc-title" class="font-serif text-xl text-slate-900 sm:text-2xl">Your cookie preferences</h2>
        <button
          v-if="decided"
          type="button"
          class="-mr-2 -mt-1 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          aria-label="Close cookie preferences"
          @click="closePreferences"
        >
          <Icon name="heroicons:x-mark" class="h-5 w-5" />
        </button>
      </div>
      <p class="mt-3 text-sm leading-relaxed text-slate-600">
        We use strictly necessary cookies to run this website. With your permission, we also use Google Analytics
        cookies to understand how the site is used. You can change your choice at any time via
        “Cookie settings” at the bottom of the page.
        <NuxtLink to="/cookie-policy" class="font-medium text-slate-900 underline underline-offset-2 hover:text-primary">Cookie Policy</NuxtLink>
      </p>

      <div v-if="preferencesOpen" id="cc-choices" class="mt-5 space-y-4 border-t border-slate-200 pt-5">
        <div class="flex gap-3">
          <input id="cc-necessary" type="checkbox" checked disabled class="cc-check" />
          <label for="cc-necessary" class="text-sm">
            <span class="font-semibold text-slate-900">Strictly necessary</span>
            <span class="mt-0.5 block leading-relaxed text-slate-500">
              Needed for the website to work and to remember your choice. Always on.
            </span>
          </label>
        </div>
        <div class="flex gap-3">
          <input id="cc-analytics" v-model="analytics" type="checkbox" class="cc-check" />
          <label for="cc-analytics" class="cursor-pointer text-sm">
            <span class="font-semibold text-slate-900">Analytics</span>
            <span class="mt-0.5 block leading-relaxed text-slate-500">
              Helps us see which pages and products visitors look at, so we can improve the website.
            </span>
          </label>
        </div>
        <p class="text-xs leading-relaxed text-slate-500">
          The map at the bottom of the page comes from Google, which may use its own cookies.
        </p>
      </div>

      <div class="mt-5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        <button type="button" class="cc-btn border border-slate-300 bg-white text-slate-900 hover:border-slate-900" @click="rejectAll">
          Reject
        </button>
        <button
          v-if="preferencesOpen"
          type="button"
          class="cc-btn order-last col-span-2 border border-slate-300 bg-white text-slate-900 hover:border-slate-900 sm:order-none"
          @click="save({ analytics })"
        >
          Save choice
        </button>
        <button
          v-else
          type="button"
          class="cc-btn order-last col-span-2 border border-slate-300 bg-white text-slate-900 hover:border-slate-900 sm:order-none"
          aria-controls="cc-choices"
          :aria-expanded="false"
          @click="openPreferences"
        >
          Manage preferences
        </button>
        <button type="button" class="cc-btn bg-primary text-white hover:bg-primary-600" @click="acceptAll">
          Accept all
        </button>
      </div>
    </section>
  </Transition>
</template>

<script setup lang="ts">
const { ready, decided, consent, preferencesOpen, init, acceptAll, rejectAll, save, openPreferences, closePreferences } =
  useCookieConsent()

const card = ref<HTMLElement | null>(null)
const analytics = ref(false)
let returnFocus: HTMLElement | null = null

onMounted(init)

// Expanding starts from the current choice and moves focus to the first choice;
// closing after opening from elsewhere (e.g. the footer) gives focus back.
watch(preferencesOpen, async (open) => {
  if (open) {
    analytics.value = consent.value?.analytics ?? false
    const active = document.activeElement as HTMLElement | null
    returnFocus = active && !card.value?.contains(active) ? active : null
    await nextTick()
    card.value?.querySelector<HTMLElement>('#cc-analytics')?.focus()
  } else {
    returnFocus?.focus?.()
    returnFocus = null
  }
})

/** Escape collapses the choices; the first-visit banner itself stays until a choice is made. */
function onEscape() {
  if (preferencesOpen.value) closePreferences()
}
</script>

<style scoped>
.cc-check {
  @apply mt-0.5 h-4 w-4 flex-shrink-0 cursor-pointer rounded border-slate-300 accent-primary disabled:cursor-not-allowed disabled:opacity-60;
}
.cc-btn {
  @apply inline-flex h-11 items-center justify-center rounded-full px-5 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2;
}
</style>
