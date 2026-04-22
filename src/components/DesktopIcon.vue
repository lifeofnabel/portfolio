<template>
  <button
    class="desktop-icon"
    :class="{
      active: isActive,
      playful: playful
    }"
    :style="iconStyle"
    @click="handleClick"
    @dblclick="handleDoubleClick"
  >
    <div class="desktop-icon-visual">
      <img
        v-if="item.image"
        :src="item.image"
        :alt="item.title"
        class="desktop-icon-image"
      />

      <div v-else class="desktop-icon-symbol">
        {{ item.icon || "[]" }}
      </div>

      <span v-if="item.fileType" class="desktop-icon-badge">
        {{ item.fileType }}
      </span>
    </div>

    <div class="desktop-icon-label">
      {{ item.title }}
    </div>
  </button>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  item: {
    type: Object,
    required: true
  },
  isActive: {
    type: Boolean,
    default: false
  },
  playful: {
    type: Boolean,
    default: true
  }
});

const emit = defineEmits(["open", "select"]);

function isMobileDevice() {
  return window.matchMedia("(max-width: 768px)").matches;
}

function handleClick() {
  emit("select", props.item);

  if (isMobileDevice()) {
    emit("open", props.item);
  }
}

function handleDoubleClick() {
  emit("open", props.item);
}

const iconStyle = computed(() => {
  if (props.item.x == null || props.item.y == null) return {};

  return {
    left: `${props.item.x}%`,
    top: `${props.item.y}%`
  };
});
</script>