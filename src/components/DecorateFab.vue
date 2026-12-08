<script setup>
import { ref } from 'vue';
import {
  PencilRuler,
  X,
  Armchair,
  LampDesk,
  Sprout,
  Frame,
  BedDouble,
  Tv,
} from '@lucide/vue';

const isOpen = ref(false);
const activeCategory = ref('seating');

const categories = [
  { id: 'seating', label: 'Seating', icon: Armchair },
  { id: 'lighting', label: 'Lighting', icon: LampDesk },
  { id: 'plants', label: 'Plants', icon: Sprout },
  { id: 'wall', label: 'Wall Decor', icon: Frame },
  { id: 'bedroom', label: 'Bedroom', icon: BedDouble },
  { id: 'tech', label: 'Tech', icon: Tv },
];
</script>

<template>
  <!-- Floating Categorized Inventory Tray (20px slide-up + opacity transition) -->
  <Transition name="tray">
    <div
      v-if="isOpen"
      class="fixed inset-x-4 bottom-37 z-40 mx-auto flex h-56 max-w-sm flex-col rounded-3xl bg-white p-2.5 shadow-xl shadow-black/15 ring-1 ring-black/8 font-['Poppins',sans-serif] select-none min-[360px]:h-76 md:inset-x-auto md:right-6 md:bottom-22 md:w-88"
    >
      <!-- Top Category Bar with Seamless Folder-Style Active Tab -->
      <div class="flex items-end justify-between">
        <button
          v-for="cat in categories"
          :key="cat.id"
          type="button"
          :aria-label="cat.label"
          @click="activeCategory = cat.id"
          class="flex h-10 w-11 items-center justify-center rounded-t-xl text-black transition-colors duration-150"
          :class="
            activeCategory === cat.id
              ? 'bg-[#ededed] opacity-100'
              : 'bg-transparent opacity-65 hover:opacity-100'
          "
        >
          <component :is="cat.icon" class="h-5 w-5" />
        </button>
      </div>

      <!-- Connected Grey Content Area (flush with active folder tab) -->
      <div
        class="flex flex-1 items-center justify-center rounded-b-2xl bg-[#ededed] p-6 text-center"
        :class="[
          activeCategory === categories[0].id ? 'rounded-tl-none' : 'rounded-tl-xl',
          activeCategory === categories[categories.length - 1].id
            ? 'rounded-tr-none'
            : 'rounded-tr-xl',
        ]"
      >
        <p class="text-sm font-medium text-black opacity-50">
          No items to display yet!
        </p>
      </div>
    </div>
  </Transition>

  <!-- Persistent 360° Rotating + Color-Shifting Edit / Close FAB -->
  <button
    type="button"
    :aria-label="isOpen ? 'Close Decorate Menu' : 'Decorate Room'"
    @click="isOpen = !isOpen"
    class="fab-morph fixed right-4 bottom-21 z-40 flex h-14 w-14 items-center justify-center rounded-full text-white active:scale-95 md:right-6 md:bottom-6"
    :class="{ 'is-open': isOpen }"
  >
    <span class="fab-icon flex items-center justify-center" :class="{ 'is-open': isOpen }">
      <X v-if="isOpen" class="h-6 w-6 stroke-[2.75]" />
      <PencilRuler v-else class="h-6 w-6" />
    </span>
  </button>
</template>

<style scoped>
/* Tray: enters from 20px below + fades in smoothly */
.tray-enter-active,
.tray-leave-active {
  transition:
    transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.24s cubic-bezier(0.22, 1, 0.36, 1);
}

.tray-enter-from,
.tray-leave-to {
  opacity: 0;
  transform: translateY(20px);
}

/* FAB: smooth teal <-> red color shift + matching glow synced with 360° spin */
.fab-morph {
  background-color: #499ca1;
  box-shadow: 0 10px 22px -4px rgba(73, 156, 161, 0.45);
  transition:
    background-color 0.38s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.38s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.15s ease;
}

.fab-morph.is-open {
  background-color: #c9180c;
  box-shadow: 0 10px 22px -4px rgba(201, 24, 12, 0.45);
}

.fab-icon {
  transform: rotate(0deg);
  transition: transform 0.38s cubic-bezier(0.22, 1, 0.36, 1);
}

.fab-icon.is-open {
  transform: rotate(360deg);
}
</style>