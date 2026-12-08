<script setup>
import { useRoute, useRouter } from 'vue-router';
import { User } from '@lucide/vue';

const route = useRoute();
const router = useRouter();
</script>

<template>
  <button
    v-if="route.name !== 'profile'"
    type="button"
    aria-label="Account Profile"
    @click="router.push('/profile')"
    class="fixed top-2 right-4 z-50 flex h-12 w-12 items-center justify-center rounded-full border-2 border-slate-400 bg-white ring-1 ring-black/5 transition-transform duration-150 active:scale-95"
  >
    <User class="h-6 w-6 text-black opacity-80" />
  </button>
</template>