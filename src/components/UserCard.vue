<script setup>
import { Building2, Citrus, User, Cake, Copy } from '@lucide/vue';
import QrcodeVue from 'qrcode.vue';

defineProps({
  profile: {
    type: Object,
    required: true,
  },
});
</script>

<template>
  <div class="mx-auto flex w-full max-w-md flex-col px-5 pt-2 pb-10">
    <!-- Portrait Card with Overlapping QR Code -->
    <div class="relative mb-6">
      <div
        class="flex h-80 w-full items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-b from-[#bce6c8] via-[#d8f1dc] to-[#a7d9b4] shadow-sm ring-1 ring-black/5"
      >
        <!-- Placeholder Character Illustration Area -->
        <div class="flex flex-col items-center text-black/40">
          <User class="h-24 w-24 stroke-[1.5]" />
        </div>
      </div>

      <!-- Overlapping White QR Card + Friend Code -->
      <div class="absolute -bottom-8 right-3 flex flex-col items-center">
        <div
          class="rounded-2xl bg-white p-2.5 shadow-lg shadow-black/12 ring-1 ring-black/8"
        >
          <QrcodeVue :value="profile.friendCode" :size="92" level="M" />
        </div>

        <button
          type="button"
          aria-label="Copy Friend Code"
          class="mt-1.5 flex items-center gap-1 text-[11px] font-medium tracking-wide text-black/65 hover:text-black"
        >
          <Copy class="h-3 w-3" />
          <span>{{ profile.friendCode }}</span>
        </button>
      </div>
    </div>

    <!-- Name & Tagline -->
    <div class="mt-2">
      <h2 class="text-2xl font-bold tracking-tight text-black">
        {{ profile.name }}
      </h2>
      <p class="mt-0.5 text-xs font-medium text-black/65">
        {{ profile.tagline }}
      </p>
    </div>

    <!-- 2x2 Info Pill Grid -->
    <div class="mt-5 grid grid-cols-2 gap-2.5">
      <div
        class="flex items-center gap-2.5 rounded-2xl border border-black/12 bg-white px-3.5 py-2.5"
      >
        <Building2 class="h-5 w-5 shrink-0 text-black/80" />
        <span class="truncate text-xs font-medium text-black">
          {{ profile.town }}
        </span>
      </div>

      <div
        class="flex items-center gap-2.5 rounded-2xl border border-black/12 bg-white px-3.5 py-2.5"
      >
        <Citrus class="h-5 w-5 shrink-0 text-black/80" />
        <span class="truncate text-xs font-medium text-black">
          {{ profile.fruit }}
        </span>
      </div>

      <div
        class="flex items-center gap-2.5 rounded-2xl border border-black/12 bg-white px-3.5 py-2.5"
      >
        <User class="h-5 w-5 shrink-0 text-black/80" />
        <span class="truncate text-xs font-medium text-black">
          {{ profile.gender }}
        </span>
      </div>

      <div
        class="flex items-center gap-2.5 rounded-2xl border border-black/12 bg-white px-3.5 py-2.5"
      >
        <Cake class="h-5 w-5 shrink-0 text-black/80" />
        <span class="truncate text-xs font-medium text-black">
          {{ profile.birthday }}
        </span>
      </div>
    </div>

    <!-- Bio / Greeting Box -->
    <div
      class="mt-3 flex min-h-24 items-center justify-center rounded-2xl border border-black/12 bg-white p-4 text-center"
    >
      <p class="text-xs font-medium text-black/75">
        {{ profile.bio }}
      </p>
    </div>
  </div>
</template>