<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useI18n } from '@/composables/useI18n'
import { useSession } from '@/features/auth/composables/useSession'
import { isTabPublic } from '@/features/auth/constants/auth.constant'

const props = defineProps({
  activeMenu: {
    type: String,
    default: 'map'
  },
  mobileOpen: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['select', 'toggle-collapse', 'close-mobile'])
const { t, currentLocale } = useI18n()
const { isAuthenticated, activePortalMeta } = useSession()

const portalStatusText = computed(() => {
  if (!isAuthenticated.value) {
    return currentLocale.value === 'en' ? 'Guest View (Public Only)' : 'Chế độ Khách (Công khai)'
  }
  const portalLabel = t(activePortalMeta.value.labelKey) || activePortalMeta.value.fallbackLabel
  return currentLocale.value === 'en' ? `Portal: ${portalLabel}` : `Cổng: ${portalLabel}`
})

const isLockedItem = (itemId) => !isAuthenticated.value && !isTabPublic(itemId)

// Phương án B: Mặc định là Dock hẹp 64px để tối ưu diện tích hải đồ trên desktop
const isExpanded = ref(false)
const isMobileViewport = ref(false)

const checkViewport = () => {
  if (typeof window === 'undefined') return
  isMobileViewport.value = window.innerWidth < 1024
  if (!isMobileViewport.value && props.mobileOpen) {
    emit('close-mobile')
  }
}

const showLabels = computed(() => isMobileViewport.value || isExpanded.value)

const toggleExpand = () => {
  isExpanded.value = !isExpanded.value
  emit('toggle-collapse', isExpanded.value)
}

const menuItems = [
  { id: 'intro', label: 'Trang Giới thiệu VTS', badge: 'Công khai', badgeType: 'neutral' },
  { id: 'map', label: 'Hải đồ AIS Live', badge: 'LIVE', badgeType: 'success', actionable: true },
  { id: 'pilot', label: 'Trạm Dẫn Tàu Hoa Tiêu', badge: 'PILOT', badgeType: 'info' },
  { id: 'twin3d', label: 'Mô hình 3D Cảng', badge: '3D', badgeType: 'info' },
  { id: 'fleet', label: 'Quản lý Đội tàu', badge: '24', badgeType: 'neutral' },
  { id: 'voyage', label: 'Kế hoạch Hành trình' },
  { id: 'berths', label: 'Cầu bến & Cảng biển' },
  { id: 'cargo', label: 'Hàng hóa & Vận đơn' },
  { id: 'design-system', label: 'Design System', badge: 'D9', badgeType: 'info' },
  { id: 'crew', label: 'Thuyền viên & Ca trực' },
  { id: 'bunker', label: 'Nhiên liệu & Kỹ thuật', badge: '1 Alert', badgeType: 'warning', actionable: true },
  { id: 'settings', label: 'Cài đặt hệ thống' }
]

const getMenuLabel = (item) => {
  return t(`sidebar.menu.${item.id}`) || item.label
}

const handleSelect = (id) => {
  hoveredTooltip.value = null
  emit('select', id)
  if (isMobileViewport.value) {
    emit('close-mobile')
  }
}

// Floating tooltip cho chế độ Dock 64px (Teleport ra body để không bị clip bởi overflow-y: auto)
const hoveredTooltip = ref(null)

const showTooltip = (event, item) => {
  if (showLabels.value) return
  const rect = event.currentTarget.getBoundingClientRect()
  hoveredTooltip.value = {
    label: getMenuLabel(item),
    badge: item.badge || '',
    top: Math.round(rect.top + rect.height / 2),
    left: Math.round(rect.right + 10)
  }
}

const hideTooltip = () => {
  hoveredTooltip.value = null
}

const handleKeyDown = (event) => {
  if (event.key === 'Escape' && props.mobileOpen) {
    emit('close-mobile')
  }
}

onMounted(() => {
  checkViewport()
  window.addEventListener('resize', checkViewport, { passive: true })
  document.addEventListener('keydown', handleKeyDown)
})

onUnmounted(() => {
  window.removeEventListener('resize', checkViewport)
  document.removeEventListener('keydown', handleKeyDown)
})
</script>

<template>
  <!-- Mobile Drawer Backdrop (< 1024px) -->
  <Transition name="sidebar-backdrop-fade">
    <div
      v-if="isMobileViewport && mobileOpen"
      class="sidebar-mobile-backdrop"
      aria-hidden="true"
      @click="emit('close-mobile')"
    ></div>
  </Transition>

  <aside
    :class="[
      'maritime-sidebar',
      {
        'is-expanded': isExpanded,
        'is-mobile-open': mobileOpen
      }
    ]"
    role="navigation"
    aria-label="Menu hàng hải"
  >
    <!-- Nút toggle mở rộng / thu hẹp trên desktop; tiêu đề ngăn kéo trên mobile -->
    <div class="sidebar-top-action">
      <button
        type="button"
        class="toggle-btn desktop-toggle-btn"
        :title="isExpanded ? t('sidebar.dockCollapse') : t('sidebar.dockExpand')"
        :aria-label="isExpanded ? t('sidebar.dockCollapse') : t('sidebar.dockExpand')"
        :aria-expanded="isExpanded"
        @click="toggleExpand"
      >
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="toggle-svg" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="2"></rect>
          <path d="M9 3v18"></path>
          <path v-if="isExpanded" d="m16 15-3-3 3-3"></path>
          <path v-else d="m14 9 3 3-3 3"></path>
        </svg>
        <span :class="['toggle-text', { 'is-hidden-label': !showLabels }]">{{ t('sidebar.collapse') }}</span>
      </button>

      <div class="mobile-drawer-header">
        <span class="mobile-drawer-title">PUN PROJECT · VTS</span>
      </div>
    </div>

    <!-- Danh sách Menu Icons (Nét mảnh Lucide-style, đứng yên tại tâm 32px ở mọi trạng thái) -->
    <nav class="sidebar-nav">
      <ul class="nav-list">
        <li v-for="item in menuItems" :key="item.id" class="nav-item-wrapper">
          <button
            type="button"
            :class="['nav-button', { active: activeMenu === item.id }]"
            :aria-label="!showLabels ? (item.badge ? `${getMenuLabel(item)} (${item.badge})` : getMenuLabel(item)) : undefined"
            :aria-current="activeMenu === item.id ? 'page' : undefined"
            @click="handleSelect(item.id)"
            @mouseenter="showTooltip($event, item)"
            @mouseleave="hideTooltip"
            @focus="showTooltip($event, item)"
            @blur="hideTooltip"
          >
            <span class="nav-icon" aria-hidden="true">
              <!-- Uniform 1.75px stroke SVG icons per F15 -->
              <svg v-if="item.id === 'intro'" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                <polyline points="9 22 9 12 15 12 15 22"></polyline>
              </svg>
              <svg v-else-if="item.id === 'map'" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"></polygon>
                <line x1="9" y1="3" x2="9" y2="18"></line>
                <line x1="15" y1="6" x2="15" y2="21"></line>
              </svg>
              <svg v-else-if="item.id === 'pilot'" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="9"></circle>
                <circle cx="12" cy="12" r="2.5"></circle>
                <line x1="12" y1="3" x2="12" y2="9.5"></line>
                <line x1="12" y1="14.5" x2="12" y2="21"></line>
                <line x1="3" y1="12" x2="9.5" y2="12"></line>
                <line x1="14.5" y1="12" x2="21" y2="12"></line>
              </svg>
              <svg v-else-if="item.id === 'twin3d'" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                <polyline points="3.29 7 12 12 20.71 7"></polyline>
                <line x1="12" y1="22" x2="12" y2="12"></line>
              </svg>
              <svg v-else-if="item.id === 'fleet'" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"></path>
                <path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76"></path>
                <path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"></path>
                <path d="M12 10v4"></path>
              </svg>
              <svg v-else-if="item.id === 'voyage'" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>
              </svg>
              <svg v-else-if="item.id === 'berths'" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="5" r="3"></circle>
                <line x1="12" y1="22" x2="12" y2="8"></line>
                <path d="M5 12H2a10 10 0 0 0 20 0h-3"></path>
              </svg>
              <svg v-else-if="item.id === 'cargo'" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="m7.5 4.27 9 5.15"></path>
                <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"></path>
                <path d="m3.3 7 8.7 5 8.7-5"></path>
                <path d="M12 22V12"></path>
              </svg>
              <svg v-else-if="item.id === 'design-system'" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle>
                <circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle>
                <circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle>
                <circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle>
                <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path>
              </svg>
              <svg v-else-if="item.id === 'crew'" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
              <svg v-else-if="item.id === 'bunker'" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <line x1="3" y1="22" x2="15" y2="22"></line>
                <line x1="4" y1="9" x2="14" y2="9"></line>
                <path d="M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18"></path>
                <path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5"></path>
              </svg>
              <svg v-else viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
            </span>

            <span :class="['nav-label', { 'is-hidden-label': !showLabels }]">{{ getMenuLabel(item) }}</span>

            <svg
              v-if="isLockedItem(item.id) && showLabels"
              class="nav-lock-icon"
              viewBox="0 0 24 24"
              width="13"
              height="13"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>

            <span
              v-else-if="item.badge"
              aria-hidden="true"
              :class="[
                'nav-badge',
                `badge-${item.badgeType || 'neutral'}`,
                { 'is-hidden-label': !showLabels }
              ]"
            >
              {{ item.badge }}
            </span>

            <!-- Chấm báo trạng thái ở chế độ Dock thu gọn cho mục cần chú ý -->
            <span
              v-if="item.actionable && !showLabels"
              aria-hidden="true"
              :class="['collapsed-dot', `dot-${item.badgeType || 'neutral'}`]"
            ></span>
          </button>
        </li>
      </ul>
    </nav>

    <!-- Sidebar Bottom Portal / Radar Status -->
    <div class="sidebar-bottom">
      <div class="radar-status-dot" :class="{ 'is-guest': !isAuthenticated }" title="Trạng thái cổng làm việc" aria-hidden="true"></div>
      <span :class="['radar-text', { 'is-hidden-label': !showLabels }]">{{ portalStatusText }}</span>
    </div>

    <!-- Teleported Floating Tooltip (không bao giờ bị clip bởi overflow-y: auto) -->
    <Teleport to="body">
      <div
        v-if="hoveredTooltip && !showLabels"
        class="sidebar-floating-tooltip"
        role="tooltip"
        :style="{ top: `${hoveredTooltip.top}px`, left: `${hoveredTooltip.left}px` }"
      >
        <span>{{ hoveredTooltip.label }}</span>
        <span v-if="hoveredTooltip.badge" class="tooltip-badge">({{ hoveredTooltip.badge }})</span>
      </div>
    </Teleport>
  </aside>
</template>

<style scoped>
.maritime-sidebar {
  width: 64px;
  flex-shrink: 0;
  background-color: var(--surface);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: width 200ms ease-out;
  position: relative;
  z-index: 90;
  user-select: none;
  overflow: hidden;
  height: 100%;
}

.maritime-sidebar.is-expanded {
  width: 264px;
}

.sidebar-top-action {
  padding: 0.625rem 0.625rem;
  border-bottom: 1px solid var(--border);
  flex-shrink: 0;
}

.toggle-btn {
  width: 100%;
  height: 36px;
  padding: 0 12px;
  display: flex;
  align-items: center;
  gap: 10px;
  border-radius: 8px;
  background-color: var(--background);
  border: 1px solid var(--border);
  color: color-mix(in srgb, var(--foreground) 72%, transparent);
  cursor: pointer;
  outline: none;
  white-space: nowrap;
  overflow: hidden;
  transition: background-color 0.15s ease, color 0.15s ease;
  font-family: var(--font-sans);
  font-size: 0.75rem;
  font-weight: 600;
}

.toggle-btn:hover {
  background-color: var(--item-hover);
  color: var(--foreground);
}

.toggle-svg {
  flex-shrink: 0;
}

.toggle-text {
  transition: opacity 150ms ease;
  white-space: nowrap;
}

.mobile-drawer-header {
  display: none;
  align-items: center;
  height: 36px;
  padding: 0 10px;
}

.mobile-drawer-title {
  font-size: 0.8125rem;
  font-weight: 700;
  color: var(--foreground);
  letter-spacing: 0.03em;
}

.sidebar-nav {
  flex: 1;
  min-height: 0;
  padding: 0.625rem;
  overflow-y: auto;
  overflow-x: hidden;
}

.nav-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.nav-item-wrapper {
  position: relative;
}

/* Cố định padding để icon đứng yên tâm 32px ở cả 2 trạng thái (shell.md) */
.nav-button {
  position: relative;
  width: 100%;
  height: 40px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 12px;
  border-radius: 10px;
  color: color-mix(in srgb, var(--foreground) 72%, transparent);
  background: transparent;
  border: none;
  cursor: pointer;
  outline: none;
  transition: background-color 0.15s ease, color 0.15s ease;
  font-family: var(--font-sans);
  font-size: var(--text-body-sm, 0.875rem);
  font-weight: 400;
  text-align: left;
  white-space: nowrap;
  overflow: hidden;
}

.nav-button:hover {
  background-color: var(--item-hover);
  color: var(--foreground);
}

.nav-button.active {
  background-color: var(--primary-light);
  color: var(--primary);
  font-weight: 500;
}

.nav-icon {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.nav-label {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
  min-width: 0;
  transition: opacity 150ms ease;
}

.nav-badge {
  font-size: 0.6875rem;
  font-variant-numeric: tabular-nums;
  padding: 2px 6px;
  border-radius: 9999px;
  font-weight: 600;
  line-height: 1.1;
  flex-shrink: 0;
  transition: opacity 150ms ease;
}

.is-hidden-label {
  opacity: 0;
  pointer-events: none;
}

.badge-neutral {
  background-color: var(--neutral-bg);
  color: var(--neutral);
}

.badge-info {
  background-color: var(--primary-light);
  color: var(--primary);
}

.badge-success {
  background-color: var(--success-bg);
  color: var(--success);
}

.badge-warning {
  background-color: var(--warning-bg);
  color: var(--warning);
}

.collapsed-dot {
  position: absolute;
  left: 29px;
  top: 7px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
}

.dot-success {
  background-color: var(--success);
}

.dot-warning {
  background-color: var(--warning);
}

.dot-neutral,
.dot-info {
  background-color: var(--primary);
}

.sidebar-bottom {
  padding: 0.75rem 1.375rem;
  border-top: 1px solid var(--border);
  display: flex;
  align-items: center;
  gap: 0.625rem;
  flex-shrink: 0;
  white-space: nowrap;
  overflow: hidden;
}

.radar-status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: var(--success);
  flex-shrink: 0;
}

.radar-status-dot.is-guest {
  background-color: var(--warning);
}

.nav-lock-icon {
  margin-left: auto;
  color: var(--muted);
  flex-shrink: 0;
}

.radar-text {
  font-size: 0.6875rem;
  color: var(--muted);
  white-space: nowrap;
  font-weight: 500;
  transition: opacity 150ms ease;
}

/* Mobile Slide-over Drawer (< 1024px) */
@media (max-width: 1023px) {
  .maritime-sidebar {
    position: fixed;
    top: 0;
    bottom: 0;
    left: 0;
    width: 264px;
    max-width: calc(100vw - 56px);
    z-index: 220;
    transform: translateX(-100%);
    transition: transform 350ms cubic-bezier(0.32, 0.72, 0, 1);
    box-shadow: var(--elevation-modal);
  }

  .maritime-sidebar.is-mobile-open {
    transform: translateX(0);
    transition: transform 500ms cubic-bezier(0.32, 0.72, 0, 1);
  }

  .desktop-toggle-btn {
    display: none;
  }

  .mobile-drawer-header {
    display: flex;
  }
}

@media (prefers-reduced-motion: reduce) {
  .maritime-sidebar {
    transition: none;
  }
}
</style>

<style>
.sidebar-mobile-backdrop {
  position: fixed;
  inset: 0;
  z-index: 210;
  background: rgba(0, 0, 0, 0.22);
}

.sidebar-backdrop-fade-enter-active {
  transition: opacity 500ms cubic-bezier(0.32, 0.72, 0, 1);
}
.sidebar-backdrop-fade-leave-active {
  transition: opacity 350ms cubic-bezier(0.32, 0.72, 0, 1);
}
.sidebar-backdrop-fade-enter-from,
.sidebar-backdrop-fade-leave-to {
  opacity: 0;
}

.sidebar-floating-tooltip {
  position: fixed;
  transform: translateY(-50%);
  z-index: 1000;
  background-color: var(--foreground);
  color: var(--background);
  padding: 0.35rem 0.65rem;
  border-radius: 8px;
  font-family: var(--font-sans);
  font-size: 0.75rem;
  font-weight: 500;
  white-space: nowrap;
  pointer-events: none;
  box-shadow: var(--elevation-popover);
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
}

.tooltip-badge {
  opacity: 0.8;
}
</style>
