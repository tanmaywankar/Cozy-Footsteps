<script setup>
import { Coins } from '@lucide/vue';
import DecorateFab from '../components/DecorateFab.vue';
</script>

<template>
  <section
    class="relative h-full w-full overflow-hidden bg-gradient-to-b from-[#7cc8ff] via-[#b8e4ff] to-[#eaf7ff] font-['Poppins',sans-serif] select-none"
  >
    <!-- Top-Left Translucent Clock Display -->
    <div class="fixed top-4 left-3.5 z-30 min-[360px]:left-5">
      <p
        class="text-xl font-bold tracking-tight text-white/75 drop-shadow-[0_2px_4px_rgba(0,0,0,0.2)] min-[360px]:text-2xl"
      >
        05:20 AM
      </p>
    </div>

    <!-- Top-Right Coin Pill (aligned beside the fixed top-2 right-4 AccountButton) -->
    <div
      class="fixed top-3 right-17 z-30 flex h-10 items-center gap-2 rounded-full bg-white px-2.5 shadow-md shadow-black/10 ring-1 ring-black/5 min-[360px]:right-19 min-[360px]:px-3.5"
    >
      <Coins class="h-4 w-4 text-black opacity-80" />
      <span class="text-sm font-semibold text-black">25,000</span>
    </div>

    <!-- Center Placeholder for the Future 3D Cutaway Home Cloud -->
    <div
      aria-hidden="true"
      class="pointer-events-none flex h-full w-full items-center justify-center"
    >
      <div class="h-44 w-64 rounded-full bg-white/55 blur-md" />
    </div>

    <!-- Self-Contained Decorate FAB & Inventory Card -->
    <DecorateFab />
  </section>
</template>