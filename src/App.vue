<script setup>
import { useRoute } from 'vue-router';
import AccountButton from './components/AccountButton.vue';
import BottomNav from './components/BottomNav.vue';

const route = useRoute();
</script>

<template>
  <main class="relative h-dvh w-screen overflow-hidden bg-[#fbf6ee]">
    <AccountButton v-if="!route.meta.hideChrome" />
    <RouterView />
    <BottomNav v-if="!route.meta.hideChrome" />
  </main>
</template>