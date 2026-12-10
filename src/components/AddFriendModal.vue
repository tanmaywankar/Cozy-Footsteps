<script setup>
import {
  X,
  QrCode,
  UserPlus,
  Copy,
  Check,
  Loader2,
  Clock,
  UserCheck,
} from "@lucide/vue";
import { gameStore } from "../stores/gameStore";
import { ref } from "vue";

defineProps({
  isOpen: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["close"]);

const copied = ref(false);

async function copyMyHandle() {
  const text = gameStore.profile?.handle
    ? `@${gameStore.profile.handle}`
    : gameStore.profile?.friend_code || "";
  if (!text) return;

  await navigator.clipboard.writeText(text);
  copied.value = true;
  setTimeout(() => {
    copied.value = false;
  }, 1500);
}

const query = ref("");
const results = ref([]);
const searching = ref(false);

async function handleSearch() {
  if (!query.value.trim()) {
    results.value = [];
    return;
  }

  searching.value = true;
  results.value = await gameStore.searchPlayers(query.value);
  searching.value = false;
}

const addingId = ref(null);

function isAlreadyFriend(playerId) {
  return gameStore.friends.some((f) => f.id === playerId);
}

function isPending(playerId) {
  return gameStore.sentRequestIds.includes(playerId);
}

async function handleAdd(player) {
  addingId.value = player.id;
  await gameStore.addFriend(player.id);
  addingId.value = null;
}
</script>

<template>
  <div
    v-if="isOpen"
    @click.self="emit('close')"
    class="fixed inset-0 z-60 flex items-center justify-center bg-black/30 p-5 font-['Poppins',sans-serif] backdrop-blur-[2px]"
  >
    <div
      class="w-full max-w-sm rounded-3xl bg-white p-5 shadow-2xl shadow-black/20 ring-1 ring-black/5 select-none"
    >
      <div class="flex items-center justify-between pb-3">
        <div>
          <h2 class="text-base font-semibold text-black">Add a Friend</h2>
          <p class="text-xs text-black opacity-65">
            Connect by handle or QR code
          </p>
        </div>

        <button
          type="button"
          aria-label="Close"
          @click="emit('close')"
          class="flex h-9 w-9 items-center justify-center rounded-full text-black opacity-70 transition-colors hover:bg-black/5 hover:opacity-100"
        >
          <X class="h-5 w-5" />
        </button>
      </div>

      <div class="mt-2 space-y-3">
        <form @submit.prevent="handleSearch" class="mt-2 space-y-3">
          <input
            v-model="query"
            type="text"
            placeholder="Enter @handle or CF-code"
            class="w-full rounded-2xl bg-black/6 px-4 py-3 text-sm font-medium text-black placeholder:text-black/45 focus:outline-none"
          />
          <button
            type="submit"
            :disabled="searching"
            class="flex w-full items-center justify-center gap-2 rounded-full bg-[#499ca1] py-3 text-sm font-semibold text-white"
          >
            <UserPlus class="h-4 w-4" />
            <span>{{ searching ? "Searching..." : "Search Player" }}</span>
          </button>
        </form>

        <!-- Search Results List -->
        <ul
          v-if="results.length > 0"
          class="mt-3 max-h-40 space-y-2 overflow-y-auto"
        >
          <li
            v-for="person in results"
            :key="person.id"
            class="flex items-center justify-between gap-2 rounded-2xl bg-black/[0.04] px-3.5 py-2.5"
          >
            <div class="min-w-0">
              <p class="truncate text-sm font-semibold text-black">
                {{ person.display_name }}
              </p>
              <p class="truncate text-[11px] text-black opacity-60">
                @{{ person.handle }} · {{ person.town_name }}
              </p>
            </div>

            <button
              type="button"
              :disabled="
                isAlreadyFriend(person.id) ||
                isPending(person.id) ||
                addingId === person.id
              "
              @click="handleAdd(person)"
              :aria-label="
                isAlreadyFriend(person.id)
                  ? 'Already friends'
                  : isPending(person.id)
                    ? 'Request pending'
                    : `Add ${person.display_name}`
              "
              class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all"
              :class="
                isAlreadyFriend(person.id) || isPending(person.id)
                  ? 'bg-black/10 text-black opacity-60'
                  : 'bg-[#499ca1] text-white active:scale-95'
              "
            >
              <Loader2 v-if="addingId === person.id" class="h-4 w-4 animate-spin" />
              <UserCheck v-else-if="isAlreadyFriend(person.id)" class="h-4 w-4" />
              <Clock v-else-if="isPending(person.id)" class="h-4 w-4" />
              <UserPlus v-else class="h-4 w-4" />
            </button>
          </li>
        </ul>
      </div>

      <div
        class="mt-4 flex items-center justify-between gap-2 rounded-2xl bg-black/5 px-4 py-3"
      >
        <div class="min-w-0">
          <p class="text-[11px] font-medium text-black opacity-60">
            Your Handle · {{ gameStore.profile?.friend_code }}
          </p>
          <p class="truncate text-sm font-semibold text-black">
            @{{ gameStore.profile?.handle || "offline" }}
          </p>
        </div>

        <div class="flex shrink-0 items-center gap-2">
          <button
            type="button"
            aria-label="Copy Handle"
            @click="copyMyHandle"
            class="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black opacity-80 shadow-sm transition-all hover:opacity-100 active:scale-95"
          >
            <Check v-if="copied" class="h-4 w-4 text-emerald-600" />
            <Copy v-else class="h-4 w-4" />
          </button>

          <button
            type="button"
            aria-label="Show QR Code"
            class="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black opacity-80 shadow-sm transition-all hover:opacity-100 active:scale-95"
          >
            <QrCode class="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>