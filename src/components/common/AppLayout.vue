<script setup>
import { ref } from 'vue'
import TheHeader from './TheHeader.vue'
import TheSidebar from './TheSidebar.vue'
import TheFooter from './TheFooter.vue'

defineProps({
  activeMenu: {
    type: String,
    default: 'map'
  }
})

const emit = defineEmits(['menu-change'])

const isMobileDrawerOpen = ref(false)

const handleToggleMobileMenu = () => {
  isMobileDrawerOpen.value = !isMobileDrawerOpen.value
}

const handleCloseMobile = () => {
  isMobileDrawerOpen.value = false
}

const handleMenuSelect = (menuId) => {
  emit('menu-change', menuId)
}
</script>

<template>
  <div class="maritime-app-layout">
    <!-- Header trên cùng -->
    <TheHeader
      :is-mobile-menu-open="isMobileDrawerOpen"
      @toggle-mobile-menu="handleToggleMobileMenu"
      @navigate="handleMenuSelect"
    />

    <!-- Thân ứng dụng: Sidebar + Không gian nội dung chính -->
    <div class="app-middle-shell">
      <TheSidebar
        :active-menu="activeMenu"
        :mobile-open="isMobileDrawerOpen"
        @select="handleMenuSelect"
        @close-mobile="handleCloseMobile"
      />

      <main class="app-viewport" role="main">
        <slot />
      </main>
    </div>

    <!-- Footer trạng thái dưới cùng -->
    <TheFooter />
  </div>
</template>

<style scoped>
.maritime-app-layout {
  height: 100dvh;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  background-color: var(--background);
  color: var(--foreground);
  overflow: hidden;
}

.app-middle-shell {
  flex: 1;
  min-height: 0;
  min-width: 0;
  display: flex;
  overflow: hidden;
}

.app-viewport {
  flex: 1;
  min-width: 0;
  min-height: 0;
  overflow-y: auto;
  position: relative;
  display: flex;
  flex-direction: column;
}
</style>
