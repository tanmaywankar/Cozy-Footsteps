<script setup>
import { Footprints } from '@lucide/vue';
</script>

<template>
  <section
    class="relative h-full w-full overflow-hidden bg-gradient-to-b from-[#7cc8ff] via-[#b8e4ff] to-[#eaf7ff] font-['Poppins',sans-serif] select-none"
  >
   <button
  type="button"
  aria-label="StreetPass Encounters"
  class="fixed top-5 left-5 z-40 flex h-17 w-17 items-center justify-center rounded-full border-3 border-slate-400 bg-white shadow-lg shadow-black/10 ring-1 ring-black/5 transition-transform duration-150 active:scale-95"
>
  <Footprints class="h-7 w-7 text-black opacity-80" />
  <span
    aria-hidden="true"
    class="absolute top-0.5 right-0.5 h-3.5 w-3.5 rounded-full bg-[#3897f0] ring-2 ring-white"
  />
</button>
  </section>
</template>