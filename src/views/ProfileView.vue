<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import {
  ArrowLeft,
  Share2,
  IdCard,
  Pencil,
  Wallet,
  Flame,
  Footprints,
  Timer,
  Landmark,
  Users,
  User,
} from '@lucide/vue';
import UserCard from '../components/UserCard.vue';

const router = useRouter();
const isCardView = ref(false);

import { computed } from 'vue';
import { gameStore } from '../stores/gameStore';

const profile = computed(() => {
  const p = gameStore.profile || {};
  const totalSteps = p.total_steps ?? 0;

  return {
    name: p.display_name || 'Islander',
    handle: p.handle ? `@${p.handle}` : '@Guest',
    tagline: p.bio || 'Walking through the clouds.',
    coins: (p.coins ?? 250).toLocaleString(),
    streakDays: p.active_days ?? 1,
    todaySteps: (p.today_steps ?? 0).toLocaleString(),
    totalKm: (totalSteps * 0.00075).toFixed(1),
    town: p.town_name || 'Cloud Utopia',
    joinedOn: p.created_at
      ? new Date(p.created_at).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })
      : 'Local Save',
    friendCode: p.friend_code || 'CF-OFFLINE',
    fruit: 'Orange',
    gender: 'Traveler',
    birthday: 'Not set',
    bio: p.bio || 'Walking through the clouds.',
  };
});

function handleBack() {
  if (isCardView.value) {
    isCardView.value = false;
    return;
  }
  router.push('/');
}
</script>

<template>
  <section
    class="flex h-full w-full flex-col overflow-y-auto bg-white font-['Poppins',sans-serif] select-none"
  >
    <!-- Top Header Bar -->
    <header
      class="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between bg-white px-4"
    >
      <button
        type="button"
        aria-label="Back"
        @click="handleBack"
        class="flex h-11 w-11 items-center justify-center rounded-full text-black opacity-80 transition-colors hover:bg-black/5 hover:opacity-100"
      >
        <ArrowLeft class="h-6 w-6" />
      </button>

      <h1 class="text-lg font-semibold text-black">
        {{ profile.name }}
      </h1>

      <button
        type="button"
        aria-label="Share Profile"
        class="flex h-11 w-11 items-center justify-center rounded-full text-black opacity-80 transition-colors hover:bg-black/5 hover:opacity-100"
      >
        <Share2 class="h-5 w-5" />
      </button>
    </header>

    <!-- User Card Sub-View -->
    <UserCard v-if="isCardView" :profile="profile" />

    <!-- Main Profile View -->
    <div v-else class="mx-auto flex w-full max-w-md flex-col px-5 pt-2 pb-10">
      <!-- Banner + Overlapping Avatar & User Card Button -->
      <div class="relative">
        <div
          class="flex h-48 w-full items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-b from-[#bce6c8] via-[#d8f1dc] to-[#a7d9b4] shadow-sm ring-1 ring-black/5"
        >
          <User class="h-20 w-20 stroke-[1.5] text-black/35" />
        </div>

        <!-- Circular Avatar Overlapping Bottom-Left -->
        <div
          class="absolute -bottom-9 left-4 flex h-22 w-22 items-center justify-center rounded-full border-4 border-white bg-[#e4f3e8] shadow-md shadow-black/10"
        >
          <User class="h-10 w-10 text-black/70" />
        </div>

        <!-- ID Card Button on Banner Bottom-Right -->
        <button
          type="button"
          aria-label="Open User Card"
          @click="isCardView = true"
          class="absolute right-3 bottom-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-black opacity-85 shadow-md shadow-black/10 transition-transform hover:opacity-100 active:scale-95"
        >
          <IdCard class="h-5 w-5" />
        </button>
      </div>

      <!-- Black Edit Profile Pill -->
      <div class="mt-3 flex justify-end">
        <button
          type="button"
          class="flex items-center gap-1.5 rounded-full bg-black px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition-transform active:scale-95"
        >
          <Pencil class="h-3.5 w-3.5" />
          <span>Edit</span>
        </button>
      </div>

      <!-- Name, Tagline & Wallet Coin Pill -->
      <div class="mt-3 flex items-start justify-between gap-3">
        <div class="min-w-0">
          <h2 class="text-2xl font-bold tracking-tight text-black">
            {{ profile.name }}
          </h2>
          <p class="mt-0.5 text-xs font-medium text-black/65">
            {{ profile.tagline }}
          </p>
        </div>

        <div
          class="flex shrink-0 items-center gap-2 rounded-full border border-black/15 bg-white px-3.5 py-1.5"
        >
          <Wallet class="h-4 w-4 text-black/75" />
          <span class="text-xs font-semibold text-black">
            {{ profile.coins }}
          </span>
        </div>
      </div>

      <!-- Stats Section -->
      <div class="mt-6">
        <h3 class="text-sm font-semibold text-black">Stats</h3>

        <!-- Top 3 Stat Cards -->
        <div class="mt-2.5 grid grid-cols-3 gap-2.5">
          <div
            class="flex flex-col items-center justify-between rounded-2xl border border-black/12 bg-white px-2 py-3 text-center"
          >
            <div class="flex items-center gap-1 text-[10px] font-medium text-black/65">
              <Flame class="h-3.5 w-3.5 text-orange-500" />
              <span>Current Streak</span>
            </div>
            <p class="my-1.5 text-lg font-bold text-black">
              {{ profile.streakDays }}
            </p>
            <span class="text-[10px] font-medium text-black/60">Days</span>
          </div>

          <div
            class="flex flex-col items-center justify-between rounded-2xl border border-black/12 bg-white px-2 py-3 text-center"
          >
            <div class="flex items-center gap-1 text-[10px] font-medium text-black/65">
              <Footprints class="h-3.5 w-3.5 text-sky-500" />
              <span>Today's steps</span>
            </div>
            <p class="my-1.5 text-lg font-bold text-black">
              {{ profile.todaySteps }}
            </p>
            <span class="text-[10px] font-medium text-black/60">Steps</span>
          </div>

          <div
            class="flex flex-col items-center justify-between rounded-2xl border border-black/12 bg-white px-2 py-3 text-center"
          >
            <div class="flex items-center gap-1 text-[10px] font-medium text-black/65">
              <Timer class="h-3.5 w-3.5 text-emerald-500" />
              <span>Total walked</span>
            </div>
            <p class="my-1.5 text-lg font-bold text-black">
              {{ profile.totalKm }}
            </p>
            <span class="text-[10px] font-medium text-black/60">Kilometers</span>
          </div>
        </div>

        <!-- Bottom 2 Info Cards -->
        <div class="mt-2.5 grid grid-cols-2 gap-2.5">
          <div
            class="relative flex items-center gap-2.5 rounded-2xl border border-black/12 bg-white p-3"
          >
            <Landmark class="h-7 w-7 shrink-0 text-emerald-500" />
            <div class="min-w-0">
              <p class="text-[11px] font-semibold text-black">Town Name</p>
              <p class="truncate text-[11px] font-medium text-black/65">
                {{ profile.town }}
              </p>
            </div>
            <Pencil class="absolute top-2.5 right-2.5 h-3 w-3 text-black/45" />
          </div>

          <div
            class="flex items-center gap-2.5 rounded-2xl border border-black/12 bg-white p-3"
          >
            <Users class="h-7 w-7 shrink-0 text-sky-500" />
            <div class="min-w-0">
              <p class="text-[11px] font-semibold text-black">Joined On</p>
              <p class="truncate text-[11px] font-medium text-black/65">
                {{ profile.joinedOn }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Achievements Section -->
      <div class="mt-6">
        <h3 class="text-sm font-semibold text-black">Achievements</h3>
        <div
          class="mt-2.5 h-24 w-full rounded-2xl border border-black/12 bg-white"
        />
      </div>
    </div>
  </section>
</template>