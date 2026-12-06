<script setup>
import { Footprints } from '@lucide/vue';
</script>

<template>
  <main class="flex h-dvh w-full flex-col items-center justify-center bg-[#f6ecda] p-6 text-center text-[#221926]">
    <div class="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[#221926] bg-[#fbf8f1] shadow-md">
      <Footprints class="h-8 w-8 text-emerald-600" />
    </div>
    <h1 class="mt-4 text-2xl font-extrabold tracking-tight">
      Cozy Footsteps
    </h1>
    <p class="mt-1 text-sm text-neutral-600">
      Vue 3 + PixiJS + Tailwind v4 starter ready. Prototype preserved in <code>Proto/</code>.
    </p>
  </main>
</template>
