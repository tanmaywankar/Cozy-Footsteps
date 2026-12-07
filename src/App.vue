<script setup>
import BottomNav from './components/BottomNav.vue';
</script>

<template>
  <main class="relative h-dvh w-screen overflow-hidden bg-[#fbf6ee]">
    <RouterView />
    <BottomNav />
  </main>
</template>