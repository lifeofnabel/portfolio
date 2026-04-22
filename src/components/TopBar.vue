<template>
  <header class="topbar">
    <div class="topbar-left">
      <div class="topbar-brand">
        <span class="topbar-brand-icon">✦</span>
        <div class="topbar-brand-texts">
          <h1 class="topbar-title">Jajehelps</h1>
          <p class="topbar-subtitle">
            {{ lang === "en" ? "creative desktop portfolio" : "kreatives Desktop-Portfolio" }}
          </p>
        </div>
      </div>
    </div>

    <div class="topbar-center">
      <p class="topbar-tagline">
        {{
          lang === "en"
            ? "projects, ideas and digital things in one place"
            : "Projekte, Ideen und digitale Dinge an einem Ort"
        }}
      </p>
    </div>

    <div class="topbar-right">
      <slot />
    </div>
  </header>
</template>

<script setup>
defineProps({
  lang: {
    type: String,
    required: true
  }
});
</script>