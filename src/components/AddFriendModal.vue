<script setup>
import { X, QrCode, UserPlus, Copy } from '@lucide/vue';

defineProps({
  isOpen: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['close']);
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
            Connect by handle or StreetPass code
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
        <input
          type="text"
          placeholder="Enter @handle (e.g. @momtook)"
          class="w-full rounded-2xl bg-black/6 px-4 py-3 text-sm font-medium text-black placeholder:text-black/45 focus:ring-2 focus:ring-[#499ca1] focus:outline-none"
        />

        <button
          type="button"
          class="flex w-full items-center justify-center gap-2 rounded-full bg-[#499ca1] py-3 text-sm font-semibold text-white shadow-sm transition-transform active:scale-98"
        >
          <UserPlus class="h-4 w-4" />
          <span>Send Friend Request</span>
        </button>
      </div>

      <div
        class="mt-4 flex items-center justify-between gap-2 rounded-2xl bg-black/5 px-4 py-3"
      >
        <div class="min-w-0">
          <p class="text-[11px] font-medium text-black opacity-60">
            Your Handle
          </p>
          <p class="truncate text-sm font-semibold text-black">
            @mayormomtook
          </p>
        </div>

        <div class="flex shrink-0 items-center gap-2">
          <button
            type="button"
            aria-label="Copy Handle"
            class="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black opacity-80 shadow-sm transition-all hover:opacity-100 active:scale-95"
          >
            <Copy class="h-4 w-4" />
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