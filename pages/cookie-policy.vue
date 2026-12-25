<template>
  <div class="bg-white">
    <section class="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <p class="text-xs font-semibold uppercase tracking-widest text-primary">Legal</p>
      <h1 class="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Cookie Policy</h1>
      <p class="mt-3 text-sm text-slate-500">Last updated {{ updated }}</p>

      <div class="policy mt-10 text-slate-700">
        <p>
          This policy explains which cookies and similar technologies the CONSTANT ENGINEERING plc website uses and
          how you can control them.
        </p>

        <h2>What cookies are</h2>
        <p>
          Cookies are small text files a website stores in your browser. Similar technologies, such as your browser's
          local storage, work in a comparable way. Some are needed for a site to work; others, such as analytics
          cookies, are optional and need your permission.
        </p>

        <h2>Your choice</h2>
        <p>
          On your first visit we ask whether you allow analytics cookies. You can accept, reject, or choose in the
          settings. Rejecting does not limit how the site works, and you can change your choice at any time.
        </p>
        <p>
          <button
            type="button"
            class="mt-1 inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            @click="openPreferences"
          >
            Open cookie settings
          </button>
          <span v-if="ready" class="mt-3 block text-sm text-slate-500 sm:ml-3 sm:mt-0 sm:inline">
            Analytics is currently <strong class="font-medium text-slate-900">{{ consent?.analytics ? 'allowed' : 'off' }}</strong>.
          </span>
        </p>

        <h2>What we use</h2>
        <div class="-mx-4 overflow-x-auto sm:mx-0">
          <table>
            <thead>
              <tr><th>Name</th><th>Category</th><th>Purpose</th><th>Kept for</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>ce-cookie-consent<br><small>local storage</small></td>
                <td>Strictly necessary</td>
                <td>Remembers your cookie choice so we do not ask again. It stays in your browser and is never sent to us.</td>
                <td>Until you clear it</td>
              </tr>
              <tr>
                <td>_ga</td>
                <td>Analytics (optional)</td>
                <td>Google Analytics: tells visits apart so we can count visitors and see which pages and products they view.</td>
                <td>2 years</td>
              </tr>
              <tr>
                <td>_ga_*</td>
                <td>Analytics (optional)</td>
                <td>Google Analytics: keeps the state of a visit.</td>
                <td>2 years</td>
              </tr>
              <tr>
                <td>Google Maps</td>
                <td>Third party</td>
                <td>The location map in our footer is loaded from Google Maps. Google may set its own cookies when the map loads; our cookie settings do not control them.</td>
                <td>Set by Google</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Until you allow analytics, Google Analytics runs without cookies and receives only basic, cookieless
          measurements. We do not use advertising cookies.
        </p>

        <h2>Third-party services</h2>
        <p>
          Google provides Google Analytics and Google Maps. You can read how Google uses cookies in its
          <a href="https://policies.google.com/technologies/cookies" target="_blank" rel="noopener noreferrer">cookie policy</a>.
          Links to other services, such as Telegram, Facebook, LinkedIn or WhatsApp, open those services, which have
          their own cookie policies.
        </p>

        <h2>Controlling cookies in your browser</h2>
        <p>
          You can also block or delete cookies in your browser settings. If you clear your browser's storage, we will
          ask for your choice again on your next visit.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about this policy? Email
          <a href="mailto:info@constanteng.com">info@constanteng.com</a>.
        </p>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const updated = '22 December 2026'
const { consent, ready, init, openPreferences } = useCookieConsent()

onMounted(init)

usePageSeo({
  title: 'Cookie Policy',
  description: 'Which cookies the Constant Engineering plc website uses, and how to change your cookie settings.'
})
</script>

<style scoped>
.policy :deep(h2) {
  @apply mt-10 mb-3 text-xl font-semibold text-slate-900;
}
.policy :deep(p) {
  @apply mt-3 leading-relaxed;
}
.policy :deep(a) {
  @apply font-medium text-slate-900 underline underline-offset-2 hover:text-primary;
}
.policy :deep(table) {
  @apply mt-4 w-full min-w-[560px] border-collapse text-left text-sm;
}
.policy :deep(th) {
  @apply border-b border-slate-200 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500 sm:px-3;
}
.policy :deep(td) {
  @apply border-b border-slate-100 px-4 py-3 align-top sm:px-3;
}
.policy :deep(small) {
  @apply text-xs text-slate-500;
}
</style>
