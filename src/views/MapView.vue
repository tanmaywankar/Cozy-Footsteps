<script setup>
import { Footprints } from '@lucide/vue';
</script>

<template>
  <section
    class="relative h-full w-full overflow-hidden bg-gradient-to-b from-[#7cc8ff] via-[#b8e4ff] to-[#eaf7ff] font-['Poppins',sans-serif] select-none"
  >
    <!-- Top-Left StreetPass Button (matches top-right AccountButton 1:1) -->
    <button
      type="button"
      aria-label="StreetPass Encounters"
      class="fixed top-2 left-4 z-40 flex h-12 w-12 items-center justify-center rounded-full border-2 border-slate-400 bg-white shadow-md shadow-black/10 ring-1 ring-black/5 transition-transform duration-150 active:scale-95"
    >
      <Footprints class="h-6 w-6 text-black opacity-80" />
      <span
        aria-hidden="true"
        class="absolute top-0 right-0 h-3 w-3 rounded-full bg-[#3897f0] ring-2 ring-white"
      />
    </button>
  </section>
</template>