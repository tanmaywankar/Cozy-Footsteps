<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { ArrowLeft, Mail, Lock, Eye, EyeOff } from '@lucide/vue';
import { gameStore } from '../stores/gameStore';

const router = useRouter();
const email = ref('');
const password = ref('');
const showPassword = ref(false);

async function handleLogin() {
  const ok = await gameStore.signIn({
    email: email.value,
    password: password.value,
  });

  if (ok) {
    router.push('/');
  }
}
</script>

<template>
  <section
    class="flex h-full w-full flex-col justify-between overflow-y-auto bg-white font-['Poppins',sans-serif] text-[#333333] select-none"
  >
    <!-- Top Header Bar -->
    <header
      class="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between bg-white px-4"
    >
      <button
        type="button"
        aria-label="Back"
        @click="router.push('/')"
        class="flex h-11 w-11 items-center justify-center rounded-full text-black opacity-80 transition-colors hover:bg-black/5 hover:opacity-100"
      >
        <ArrowLeft class="h-6 w-6" />
      </button>

      <h1 class="text-lg font-semibold text-black">Log in</h1>

      <div class="h-11 w-11" aria-hidden="true"></div>
    </header>

    <!-- Centered Body -->
    <div class="mx-auto flex w-full max-w-sm flex-col px-7 py-4">
      <!-- Brand Header -->
      <div class="flex items-center gap-4">
        <div class="h-20 w-20 shrink-0 rounded-2xl border-2 border-[#7b8482] bg-[#8cd9c4]"></div>
        <div class="flex items-start gap-1.5">
          <span class="text-2xl font-extrabold leading-tight tracking-tight text-[#383634]">
            Cozy<br />Footsteps
          </span>
          <svg class="mt-0.5 h-7 w-7 text-[#383634]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z" />
            <path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z" />
            <path d="M16 17h4" />
            <path d="M4 13h4" />
          </svg>
        </div>
      </div>

      <!-- Greeting -->
      <div class="mt-8">
        <h2 class="text-2xl font-bold text-[#383634]">Hello there!</h2>
        <p class="mt-1 text-xs text-[#666666]">Login to connect with players worldwide</p>
      </div>

      <!-- Error Banner -->
      <p
        v-if="gameStore.error"
        class="mt-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-600"
      >
        {{ gameStore.error }}
      </p>

      <!-- Form -->
      <form @submit.prevent="handleLogin" class="mt-5 flex flex-col gap-3.5">
        <div class="relative flex items-center">
          <Mail class="pointer-events-none absolute left-3.5 h-4 w-4 text-[#7a7a7a]" />
          <input
            v-model="email"
            type="email"
            placeholder="Email"
            required
            class="w-full rounded-xl border border-[#8e8e8e] py-3 pl-10 pr-4 text-sm text-[#333333] placeholder-[#7a7a7a] outline-none focus:border-[#4c8c38]"
          />
        </div>

        <div class="relative flex items-center">
          <Lock class="pointer-events-none absolute left-3.5 h-4 w-4 text-[#7a7a7a]" />
          <input
            v-model="password"
            :type="showPassword ? 'text' : 'password'"
            placeholder="Password"
            required
            class="w-full rounded-xl border border-[#8e8e8e] py-3 pl-10 pr-10 text-sm text-[#333333] placeholder-[#7a7a7a] outline-none focus:border-[#4c8c38]"
          />
          <button
            type="button"
            @click="showPassword = !showPassword"
            class="absolute right-3 text-[#7a7a7a] hover:text-[#333333]"
            :aria-label="showPassword ? 'Hide password' : 'Show password'"
          >
            <EyeOff v-if="showPassword" class="h-4 w-4" />
            <Eye v-else class="h-4 w-4" />
          </button>
        </div>

        <button type="button" class="self-start text-xs font-medium text-[#2563eb] hover:underline">
          Forgot your password?
        </button>

        <button
          type="submit"
          :disabled="gameStore.loading"
          class="mt-1 w-full rounded-xl border-2 border-[#487e36] bg-[#95ea77] py-2.5 text-sm font-semibold text-[#23381c] transition active:scale-[0.99] disabled:opacity-50"
        >
          {{ gameStore.loading ? 'Logging in...' : 'Log in' }}
        </button>
      </form>

      <!-- Divider -->
      <div class="my-3.5 text-center text-xs font-semibold text-[#555555]">OR</div>

      <!-- Social Buttons -->
      <div class="grid grid-cols-2 gap-3">
        <button
          type="button"
          class="flex items-center justify-center gap-2 rounded-xl border border-[#666666] bg-white py-2.5 text-xs font-medium text-[#333333] transition hover:bg-neutral-50"
        >
          <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="6" y1="12" x2="10" y2="12" />
            <line x1="8" y1="10" x2="8" y2="14" />
            <line x1="15" y1="13" x2="15.01" y2="13" />
            <line x1="18" y1="11" x2="18.01" y2="11" />
            <rect x="2" y="6" width="20" height="12" rx="4" />
          </svg>
          Google play
        </button>

        <button
          type="button"
          class="flex items-center justify-center gap-2 rounded-xl border border-[#666666] bg-white py-2.5 text-xs font-medium text-[#333333] transition hover:bg-neutral-50"
        >
          <svg class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.08-.52 2.72-1.3Z" />
          </svg>
          Apple game
        </button>
      </div>

      <!-- Signup Link -->
      <p class="mt-5 text-center text-xs text-[#444444]">
        Do not have an account yet?
        <RouterLink to="/signup" @click="gameStore.error = null" class="font-semibold text-[#2563eb] hover:underline">
          Signup
        </RouterLink>
      </p>
    </div>

    <!-- Footer -->
    <footer class="mx-auto w-full max-w-sm px-7 pb-5 text-xs text-[#555555]">
      ©2026 Tanmay Wankar
    </footer>
  </section>
</template>