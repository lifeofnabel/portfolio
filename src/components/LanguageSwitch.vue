<template>
  <div class="language-switch">
    <button
      class="lang-btn"
      :class="{ active: modelValue === 'en' }"
      @click="$emit('update:modelValue', 'en')"
    >
      EN
    </button>

    <button
      class="lang-btn"
      :class="{ active: modelValue === 'de' }"
      @click="$emit('update:modelValue', 'de')"
    >
      DE
    </button>
  </div>
</template>

<script setup>
defineProps({
  modelValue: {
    type: String,
    required: true
  }
});

defineEmits(["update:modelValue"]);
</script>