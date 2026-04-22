<template>
  <div class="window-shell" @click.self="$emit('close')">
    <article class="window-panel">
      <button class="window-close-float" type="button" @click="$emit('close')">
        ✕
      </button>

      <aside class="window-side">
        <div class="window-side-top">
          <div class="window-side-icon">
            {{ item.icon || "✦" }}
          </div>

          <div class="window-side-heading">
            <p class="window-side-kicker">Workspace</p>
            <h2 class="window-side-title">{{ item.title }}</h2>
            <p v-if="content.subtitle" class="window-side-subtitle">
              {{ content.subtitle }}
            </p>
          </div>
        </div>

        <div v-if="content.links?.length" class="window-side-actions">
          <a
            v-for="link in content.links"
            :key="link.label"
            :href="link.href"
            class="window-side-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ link.label }}
          </a>
        </div>

        <div v-if="content.points?.length" class="window-side-points">
          <p class="window-mini-title">Quick view</p>
          <ul>
            <li v-for="point in content.points" :key="point">
              {{ point }}
            </li>
          </ul>
        </div>
      </aside>

      <main class="window-main">
        <section v-if="content.text" class="window-hero">
          <p class="window-hero-text">
            {{ content.text }}
          </p>
        </section>

        <section v-if="content.sections?.length" class="window-content-grid">
          <div
            v-for="section in content.sections"
            :key="section.title"
            class="window-content-block"
          >
            <div class="window-content-head">
              <h3 class="window-content-title">{{ section.title }}</h3>
            </div>

            <p v-if="section.text" class="window-content-text">
              {{ section.text }}
            </p>

            <ul v-if="section.items?.length" class="window-content-list">
              <li
                v-for="sectionItem in section.items"
                :key="sectionItem"
                class="window-content-list-item"
              >
                {{ sectionItem }}
              </li>
            </ul>

            <div v-if="section.links?.length" class="window-content-links">
              <a
                v-for="link in section.links"
                :key="link.label"
                :href="link.href"
                class="window-inline-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                {{ link.label }}
              </a>
            </div>
          </div>
        </section>

        <section
          v-else-if="content.points?.length && !content.links?.length"
          class="window-simple-list-wrap"
        >
          <ul class="window-simple-list">
            <li v-for="point in content.points" :key="point">
              {{ point }}
            </li>
          </ul>
        </section>
      </main>
    </article>
  </div>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  item: {
    type: Object,
    required: true
  },
  lang: {
    type: String,
    required: true
  }
});

defineEmits(["close"]);

const content = computed(() => {
  return props.item.content?.[props.lang] || {};
});
</script>