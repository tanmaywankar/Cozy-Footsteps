<script setup>
import AccountButton from './components/AccountButton.vue';
import BottomNav from './components/BottomNav.vue';
</script>

<template>
  <main class="relative h-dvh w-screen overflow-hidden bg-[#fbf6ee]">
    <AccountButton />
    <RouterView />
    <BottomNav />
  </main>
</template>