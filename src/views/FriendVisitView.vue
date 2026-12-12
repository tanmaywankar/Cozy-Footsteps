<script setup>
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ArrowLeft, User } from '@lucide/vue';
import { gameStore } from '../stores/gameStore';

const route = useRoute();
const router = useRouter();

const friend = computed(() => {
  const handle = route.params.handle;
  const fromList = gameStore.friends.find((f) => f.handle === handle);
  if (fromList) return fromList;
  if (gameStore.visitingFriend?.handle === handle) return gameStore.visitingFriend;
  return null;
});

function goBackToFriends() {
  gameStore.leaveVisit();
  router.push('/friends');
}
</script>

<template>
  <section
    class="relative flex h-full w-full flex-col overflow-hidden bg-gradient-to-b from-[#7cc8ff] via-[#b8e4ff] to-[#eaf7ff] font-['Poppins',sans-serif] select-none"
  >
    <!-- Responsive Visit Header: Full-width white bar on mobile, floating pill + avatar button on desktop -->
    <header
      class="sticky top-0 z-30 flex h-16 w-full shrink-0 items-center justify-between border-b border-black/8 bg-white px-4 md:fixed md:top-4 md:left-0 md:border-b-0 md:bg-transparent md:px-6"
    >
      <div
        class="flex flex-1 items-center justify-between md:h-12 md:w-72 md:flex-none md:rounded-full md:bg-white md:pr-6 md:pl-2 md:shadow-md md:shadow-black/10 md:ring-1 md:ring-black/5"
      >
        <button
          type="button"
          aria-label="Back to Friends"
          @click="goBackToFriends"
          class="flex h-10 w-10 items-center justify-center rounded-full text-black transition-colors hover:bg-black/5 active:scale-95"
        >
          <ArrowLeft class="h-5 w-5" />
        </button>

        <h1 class="truncate text-sm font-semibold text-black md:flex-1 md:text-center">
          {{ friend ? `${friend.display_name}'s House` : "Friend's House" }}
        </h1>

        <!-- Mobile-only spacer keeping title centered between Back and Avatar -->
        <div class="w-2 md:hidden" aria-hidden="true" />
      </div>

      <!-- Top-Right Friend Profile Button (for future Friend Profile / ID Card sheet) -->
      <button
        type="button"
        :aria-label="friend ? `View ${friend.display_name}'s profile` : 'View friend profile'"
        class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-black/15 bg-white text-black/75 transition-transform hover:bg-black/5 active:scale-95 md:h-12 md:w-12 md:border-0 md:shadow-md md:shadow-black/10 md:ring-1 md:ring-black/5"
      >
        <User class="h-5 w-5" />
      </button>
    </header>

    <!-- Center Placeholder for the Future 3D Cutaway Friend's House -->
    <div
      aria-hidden="true"
      class="pointer-events-none flex flex-1 items-center justify-center"
    >
      <div class="h-44 w-64 rounded-full bg-white/55 blur-md" />
    </div>
  </section>
</template>