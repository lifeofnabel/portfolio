<template>
  <div class="app-shell">
    <TopBar :lang="lang">
      <LanguageSwitch v-model="lang" />
    </TopBar>

    <main class="desktop-area">
      <DesktopIcon
        v-for="item in desktopItems"
        :key="item.id"
        :item="item"
        :is-active="selectedItem?.id === item.id"
        @select="selectItem"
        @open="openWindow"
      />
    </main>

    <WindowCard
      v-if="activeItem"
      :item="activeItem"
      :lang="lang"
      @close="closeWindow"
    />

    <TaskBar
      :selected-item="selectedItem"
      :active-item="activeItem"
      :current-time="currentTime"
      :current-date="currentDate"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import TopBar from "./components/TopBar.vue";
import TaskBar from "./components/TaskBar.vue";
import DesktopIcon from "./components/DesktopIcon.vue";
import WindowCard from "./components/WindowCard.vue";
import LanguageSwitch from "./components/LanguageSwitch.vue";
import { desktopItems } from "./data/desktopItems";

const lang = ref("en");
const selectedItem = ref(null);
const activeItem = ref(null);
const currentTime = ref("");
const currentDate = ref("");

function selectItem(item) {
  selectedItem.value = item;
}

function openWindow(item) {
  selectedItem.value = item;
  activeItem.value = item;
}

function closeWindow() {
  activeItem.value = null;
}

function updateClock() {
  const now = new Date();

  currentTime.value = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });

  currentDate.value = now.toLocaleDateString([], {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  });
}

function handleGlobalClick(event) {
  const clickedInsideIcon = event.target.closest(".desktop-icon");
  const clickedInsideWindow = event.target.closest(".window-card");
  const clickedInsideTaskbar = event.target.closest(".taskbar");

  if (!clickedInsideIcon && !clickedInsideWindow && !clickedInsideTaskbar) {
    selectedItem.value = null;
  }
}

let clockTimer = null;

onMounted(() => {
  updateClock();
  clockTimer = setInterval(updateClock, 1000);
  window.addEventListener("click", handleGlobalClick);
});

onBeforeUnmount(() => {
  if (clockTimer) clearInterval(clockTimer);
  window.removeEventListener("click", handleGlobalClick);
});
</script>