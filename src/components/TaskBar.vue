<template>
  <footer class="micro-taskbar">
    <div class="micro-taskbar__left">
      <button class="micro-taskbar__brand" type="button" aria-label="Home">
        <span class="micro-taskbar__brand-glow"></span>
        <span class="micro-taskbar__brand-icon">✦</span>
      </button>
    </div>

    <div class="micro-taskbar__center">
      <button
        v-if="selectedItem"
        class="micro-taskbar__chip is-selected"
        type="button"
        :title="selectedItem.title"
      >
        <span class="micro-taskbar__chip-icon">
          {{ selectedItem.icon || "◌" }}
        </span>
      </button>

      <button
        v-if="activeItem"
        class="micro-taskbar__chip is-active"
        type="button"
        :title="activeItem.title"
      >
        <span class="micro-taskbar__chip-icon">
          {{ activeItem.icon || "◉" }}
        </span>
      </button>
    </div>

    <div class="micro-taskbar__right">
      <div class="micro-taskbar__time-pill">
        <span class="micro-taskbar__time-dot"></span>
        <span class="micro-taskbar__time">{{ currentTime }}</span>
      </div>
    </div>
  </footer>
</template>

<script setup>
defineProps({
  selectedItem: {
    type: Object,
    default: null
  },
  activeItem: {
    type: Object,
    default: null
  },
  currentTime: {
    type: String,
    default: "00:00"
  },
  currentDate: {
    type: String,
    default: ""
  }
});
</script>