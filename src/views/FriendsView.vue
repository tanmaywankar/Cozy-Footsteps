<script setup>
import { ref } from "vue";
import { Search, User, TrainFront, Plus, Users, Check } from "@lucide/vue";
import AddFriendModal from "../components/AddFriendModal.vue";
import { gameStore } from "../stores/gameStore";
import { useRouter } from "vue-router";

const router = useRouter();
const isAddModalOpen = ref(false);
const activeTab = ref("friends");
const isFabVisible = ref(true);
const listRef = ref(null);
let lastScrollTop = 0;

const acceptingId = ref(null);

function switchTab(tab) {
  activeTab.value = tab;
  isFabVisible.value = true;
  lastScrollTop = 0;
  if (listRef.value) listRef.value.scrollTop = 0;
}

function startCloudRide(friend) {
  gameStore.visitFriend(friend);
  router.push(`/visit/${friend.handle}`);
}

async function handleAccept(senderId) {
  acceptingId.value = senderId;
  await gameStore.acceptFriend(senderId);
  acceptingId.value = null;
}

function handleScroll() {
  const el = listRef.value;
  if (!el) return;

  const currentScrollTop = el.scrollTop;
  const delta = currentScrollTop - lastScrollTop;

  if (currentScrollTop <= 8) {
    isFabVisible.value = true;
  } else if (delta > 4) {
    isFabVisible.value = false;
  } else if (delta < -4) {
    isFabVisible.value = true;
  }

  lastScrollTop = currentScrollTop;
}
</script>

<template>
  <section
    class="relative flex h-full w-full flex-col bg-white font-['Poppins',sans-serif] select-none"
  >
    <!-- Standard 64px (h-16) Top Header Bar -->
    <header
      class="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between border-b border-black/8 bg-white px-4"
    >
      <button
        type="button"
        aria-label="Search Friends"
        class="flex h-11 w-11 items-center justify-center rounded-full text-black opacity-70 transition-all hover:bg-black/5 hover:opacity-100"
      >
        <Search class="h-5 w-5" />
      </button>

      <h1 class="text-lg font-semibold text-black">Friends</h1>

      <!-- Right spacer balancing the search icon so "Friends" stays centered -->
      <div class="h-11 w-11" aria-hidden="true" />
    </header>

    <!-- 1. Logged-Out Gate (shown when gameStore.session is null) -->
    <div
      v-if="!gameStore.session"
      class="flex flex-1 flex-col items-center justify-center px-6 pb-24 text-center"
    >
      <div
        class="flex h-16 w-16 items-center justify-center rounded-full bg-black/6 text-black opacity-75"
      >
        <Users class="h-8 w-8" />
      </div>
      <h2 class="mt-4 text-lg font-semibold text-black">
        Connect with Friends
      </h2>
      <p class="mt-1 max-w-xs text-xs leading-relaxed text-black opacity-65">
        Log in or create an account to add friends by handle and take Cloud
        Rides to visit their islands.
      </p>
      <div class="mt-6 flex w-full max-w-xs flex-col gap-2.5">
        <RouterLink
          to="/login"
          class="w-full rounded-full bg-[#499ca1] py-3 text-center text-sm font-semibold text-white shadow-sm"
        >
          Log in
        </RouterLink>
        <RouterLink
          to="/signup"
          class="w-full rounded-full border border-black/15 bg-white py-3 text-center text-sm font-semibold text-black"
        >
          Create account
        </RouterLink>
      </div>
    </div>

    <!-- 2. Signed-In Friends View -->
    <template v-else>
      <!-- Segmented Friends / Requests Tab Switcher (no bottom border, no total friend count) -->
      <div class="bg-white px-4 pt-3 pb-1">
        <div
          class="mx-auto flex w-full max-w-xl gap-1.5 rounded-full bg-black/[0.05] p-1"
        >
          <button
            type="button"
            @click="switchTab('friends')"
            class="flex-1 rounded-full py-1.5 text-xs font-semibold transition-all"
            :class="
              activeTab === 'friends'
                ? 'bg-white text-black shadow-xs'
                : 'text-black opacity-65 hover:opacity-100'
            "
          >
            Friends
          </button>

          <button
            type="button"
            @click="switchTab('requests')"
            class="flex flex-1 items-center justify-center gap-1.5 rounded-full py-1.5 text-xs font-semibold transition-all"
            :class="
              activeTab === 'requests'
                ? 'bg-white text-black shadow-xs'
                : 'text-black opacity-65 hover:opacity-100'
            "
          >
            <span>Requests</span>
            <span
              v-if="gameStore.incomingRequests.length > 0"
              class="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#499ca1] px-1 text-[10px] font-bold text-white"
            >
              {{ gameStore.incomingRequests.length }}
            </span>
          </button>
        </div>
      </div>

      <!-- Scrollable List Container -->
      <div
        ref="listRef"
        class="flex-1 overflow-y-auto px-4 pt-3 pb-28 md:px-8 md:pt-5 md:pb-12"
        @scroll.passive="handleScroll"
      >
        <!-- TAB 1: Friends List -->
        <template v-if="activeTab === 'friends'">
          <ul
            v-if="gameStore.friends.length > 0"
            class="mx-auto w-full max-w-xl divide-y divide-black/[0.04]"
          >
            <li
              v-for="friend in gameStore.friends"
              :key="friend.id"
              class="flex items-center justify-between gap-4 rounded-2xl py-2.5 transition-colors md:px-3 md:hover:bg-black/[0.03]"
            >
              <div class="flex min-w-0 items-center gap-4">
                <div
                  class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-black/10 text-black opacity-75"
                >
                  <User class="h-6 w-6" />
                </div>

                <div class="min-w-0">
                  <p class="truncate text-base font-medium text-black">
                    {{ friend.display_name }}
                  </p>
                  <p class="truncate text-xs text-black opacity-55">
                    @{{ friend.handle }} · {{ friend.town_name }}
                  </p>
                </div>
              </div>

              <button
                type="button"
                @click="startCloudRide(friend)"
                :aria-label="`Visit ${friend.display_name}'s cloud`"
                class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-black/10 text-black opacity-75 transition-all duration-150 hover:bg-black/15 hover:opacity-100 active:scale-95"
              >
                <TrainFront class="h-5 w-5" />
              </button>
            </li>
          </ul>

          <p
            v-else
            class="pt-20 text-center text-lg font-medium text-black opacity-50"
          >
            No friends yet! <br />tap + to add someone
          </p>
        </template>

        <!-- TAB 2: Incoming Friend Requests -->
        <template v-else>
          <ul
            v-if="gameStore.incomingRequests.length > 0"
            class="mx-auto w-full max-w-xl divide-y divide-black/[0.04]"
          >
            <li
              v-for="req in gameStore.incomingRequests"
              :key="req.id"
              class="flex items-center justify-between gap-4 rounded-2xl py-2.5 transition-colors md:px-3 md:hover:bg-black/[0.03]"
            >
              <div class="flex min-w-0 items-center gap-4">
                <div
                  class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-black/10 text-black opacity-75"
                >
                  <User class="h-6 w-6" />
                </div>

                <div class="min-w-0">
                  <p class="truncate text-base font-medium text-black">
                    {{ req.display_name }}
                  </p>
                  <p class="truncate text-xs text-black opacity-55">
                    @{{ req.handle }} · {{ req.town_name }}
                  </p>
                </div>
              </div>

              <button
                type="button"
                :disabled="acceptingId === req.id"
                :aria-label="`Accept ${req.display_name}`"
                @click="handleAccept(req.id)"
                class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#499ca1] text-white transition-all duration-150 hover:brightness-105 active:scale-95 disabled:opacity-50"
              >
                <Check class="h-5 w-5" />
              </button>
            </li>
          </ul>

          <p
            v-else
            class="pt-20 text-center text-sm font-medium text-black opacity-50"
          >
            No pending requests
          </p>
        </template>
      </div>

      <!-- Scroll-Hiding Teal Add Friend FAB -->
      <button
        type="button"
        aria-label="Add Friend"
        :aria-hidden="!isFabVisible"
        :tabindex="isFabVisible ? 0 : -1"
        class="add-fab fixed right-4 bottom-21 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#499ca1] text-white shadow-lg shadow-black/15 hover:brightness-105 active:scale-95 md:right-6 md:bottom-6"
        :class="{ 'is-hidden': !isFabVisible }"
        @click="isAddModalOpen = true"
      >
        <Plus class="h-6 w-6 stroke-[2.5]" />
      </button>

      <!-- Add Friend Modal -->
      <AddFriendModal
        :is-open="isAddModalOpen"
        @close="isAddModalOpen = false"
      />
    </template>
  </section>
</template>

<style scoped>
.add-fab {
  transform: scale(1) rotate(0deg);
  opacity: 1;
  transition:
    transform 0.32s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.25s ease,
    filter 0.15s ease;
}

.add-fab.is-hidden {
  transform: scale(0) rotate(-180deg);
  opacity: 0;
  pointer-events: none;
}
</style>
