<script setup>
import { ref } from 'vue';
import {
  Search,
  User,
  TrainFront,
  Plus,
  X,
  QrCode,
  UserPlus,
  Check,
} from '@lucide/vue';

const isAddModalOpen = ref(false);
const handleInput = ref('');
const inviteSent = ref(false);

const friends = ref([
  { id: 1, name: 'Tom nook', handle: '@tomnook' },
  { id: 2, name: 'Jason todd', handle: '@redhood' },
  { id: 3, name: 'Isabelle', handle: '@isabelle' },
  { id: 4, name: 'Dick Grayson', handle: '@nightwing' },
  { id: 5, name: 'Harvey', handle: '@harvey' },
  { id: 6, name: 'Bane', handle: '@bane' },
  { id: 7, name: 'Daisy', handle: '@daisy' },
  { id: 8, name: 'Wei Wu', handle: '@weiwu' },
  { id: 9, name: 'Fred', handle: '@fred' },
]);

function sendFriendRequest() {
  if (!handleInput.value.trim()) return;
  inviteSent.value = true;
  setTimeout(() => {
    inviteSent.value = false;
    handleInput.value = '';
    isAddModalOpen.value = false;
  }, 900);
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
        class="flex h-10 w-10 items-center justify-center rounded-full text-black opacity-70 transition-all hover:bg-black/5 hover:opacity-100"
      >
        <Search class="h-5 w-5" />
      </button>

      <h1 class="text-base font-semibold text-black">Friends</h1>

      <!-- Right spacer balancing the search icon so "Friends" stays centered -->
      <div class="h-10 w-10" aria-hidden="true" />
    </header>

    <!-- Scrollable Friend List -->
    <div class="flex-1 overflow-y-auto px-5 pt-4 pb-28 md:pb-10">
      <ul class="mx-auto w-full max-w-lg space-y-3.5">
        <li
          v-for="friend in friends"
          :key="friend.id"
          class="flex items-center justify-between gap-3 py-1"
        >
          <div class="flex min-w-0 items-center gap-3.5">
            <div
              class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-black/10 text-black opacity-75"
            >
              <User class="h-5 w-5" />
            </div>

            <span class="truncate text-[15px] font-medium text-black">
              {{ friend.name }}
            </span>
          </div>

          <button
            type="button"
            :aria-label="`Visit ${friend.name}'s cloud`"
            class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black/10 text-black opacity-75 transition-all duration-150 hover:bg-black/15 hover:opacity-100 active:scale-95"
          >
            <TrainFront class="h-5 w-5" />
          </button>
        </li>
      </ul>
    </div>

    <!-- Teal Add Friend FAB -->
    <button
      type="button"
      aria-label="Add Friend"
      @click="isAddModalOpen = true"
      class="fixed right-5 bottom-24 z-40 flex h-13 w-13 items-center justify-center rounded-full bg-[#499ca1] text-white shadow-lg shadow-black/15 transition-transform duration-150 hover:brightness-105 active:scale-95 md:right-6 md:bottom-6"
    >
      <Plus class="h-6 w-6 stroke-[2.5]" />
    </button>

    <!-- Centered Add Friend Modal (above BottomNav) -->
    <div
      v-if="isAddModalOpen"
      @click.self="isAddModalOpen = false"
      class="fixed inset-0 z-60 flex items-center justify-center bg-black/30 p-5 backdrop-blur-[2px]"
    >
      <div
        class="w-full max-w-sm rounded-3xl bg-white p-5 shadow-2xl shadow-black/20 ring-1 ring-black/5"
      >
        <div class="flex items-center justify-between pb-3">
          <div>
            <h2 class="text-base font-semibold text-black">Add a Friend</h2>
            <p class="text-xs text-black opacity-65">
              Connect by handle or StreetPass code
            </p>
          </div>
          <button
            type="button"
            aria-label="Close"
            @click="isAddModalOpen = false"
            class="rounded-full p-2 text-black opacity-70 hover:bg-black/5 hover:opacity-100"
          >
            <X class="h-5 w-5" />
          </button>
        </div>

        <form @submit.prevent="sendFriendRequest" class="mt-2 space-y-3">
          <input
            v-model="handleInput"
            type="text"
            placeholder="Enter @handle (e.g. @momtook)"
            class="w-full rounded-2xl bg-black/6 px-4 py-3 text-sm font-medium text-black placeholder:text-black/45 focus:ring-2 focus:ring-[#499ca1] focus:outline-none"
          />

          <button
            type="submit"
            class="flex w-full items-center justify-center gap-2 rounded-full bg-[#499ca1] py-3 text-sm font-semibold text-white shadow-sm transition-transform active:scale-98"
          >
            <Check v-if="inviteSent" class="h-4 w-4" />
            <UserPlus v-else class="h-4 w-4" />
            <span>{{ inviteSent ? 'Request Sent!' : 'Send Friend Request' }}</span>
          </button>
        </form>

        <div
          class="mt-4 flex items-center justify-between rounded-2xl bg-black/5 px-4 py-3"
        >
          <div>
            <p class="text-[11px] font-medium text-black opacity-60">
              Your Handle
            </p>
            <p class="text-sm font-semibold text-black">@mayormomtook</p>
          </div>
          <button
            type="button"
            aria-label="Show QR Code"
            class="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black opacity-80 shadow-sm hover:opacity-100"
          >
            <QrCode class="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  </section>
</template>