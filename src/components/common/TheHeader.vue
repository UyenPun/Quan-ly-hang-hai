<script setup>
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue'
import { useTheme } from '@/composables/useTheme'
import { useI18n } from '@/composables/useI18n'
import { useSession } from '@/features/auth/composables/useSession'

defineProps({
  isMobileMenuOpen: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['toggle-mobile-menu', 'navigate'])

const { isDark, toggleTheme, themeTooltip, isAutoTime } = useTheme()
const { currentLocale, setLocale, t } = useI18n()
const { isAuthenticated, session, activePortalMeta } = useSession()

const headerPortalLabel = computed(() => {
  return t(activePortalMeta.value.labelKey) || activePortalMeta.value.fallbackLabel
})

const officerDisplayName = computed(() => {
  return session.value?.displayName || t('common.header.officerName')
})

const officerRoleText = computed(() => {
  if (!session.value) return t('common.header.officerRole')
  return `${headerPortalLabel.value} · ${session.value.email}`
})

const officerInitials = computed(() => {
  return session.value?.initials || 'T'
})

// Đồng hồ UTC Live chuẩn hàng hải
const utcTime = ref('')
let timer = null

const updateUtcTime = () => {
  const now = new Date()
  const hours = String(now.getUTCHours()).padStart(2, '0')
  const minutes = String(now.getUTCMinutes()).padStart(2, '0')
  const seconds = String(now.getUTCSeconds()).padStart(2, '0')
  utcTime.value = `UTC ${hours}:${minutes}:${seconds}`
}

// Danh sách tàu theo dõi nhanh
const currentVesselId = ref('VNS-PACIFIC')
const vessels = [
  { id: 'VNS-PACIFIC', name: 'VNS PACIFIC', imo: 'IMO 9481231', speed: '14.8 kts', eta: 'Cái Mép (19/11)' },
  { id: 'HAI-AN-EAST', name: 'HAI AN EAST', imo: 'IMO 9214456', speed: '0.0 kts', eta: 'Cát Lái (Đã cập)' },
  { id: 'SAIGON-TANKER', name: 'SAIGON TANKER', imo: 'IMO 9651098', speed: '11.2 kts', eta: 'Hải Phòng (22/11)' }
]

const selectedVessel = computed(() => vessels.find((v) => v.id === currentVesselId.value) || vessels[0])

const isVesselMenuOpen = ref(false)
const vesselTriggerRef = ref(null)
const vesselMenuPos = ref({ top: 60, left: 0, width: 260 })

const isAccountMenuOpen = ref(false)
const accountTriggerRef = ref(null)
const accountMenuPos = ref({ top: 60, right: 16 })

const updateAccountMenuPos = () => {
  if (!accountTriggerRef.value) return
  const rect = accountTriggerRef.value.getBoundingClientRect()
  accountMenuPos.value = {
    top: Math.round(rect.bottom + 8),
    right: Math.max(12, Math.round(window.innerWidth - rect.right))
  }
}

const toggleAccountMenu = async () => {
  isVesselMenuOpen.value = false
  if (isAccountMenuOpen.value) {
    isAccountMenuOpen.value = false
    return
  }
  await nextTick()
  updateAccountMenuPos()
  isAccountMenuOpen.value = true
}

const handleAccountAction = (target) => {
  isAccountMenuOpen.value = false
  emit('navigate', target)
}

const updateVesselMenuPos = () => {
  if (typeof window !== 'undefined' && window.innerWidth < 768) {
    isVesselMenuOpen.value = false
    return
  }
  if (!vesselTriggerRef.value) return
  const rect = vesselTriggerRef.value.getBoundingClientRect()
  const width = Math.max(304, Math.round(rect.width))
  const maxLeft = Math.max(12, window.innerWidth - width - 12)
  vesselMenuPos.value = {
    top: Math.round(rect.bottom + 8),
    left: Math.min(Math.round(rect.left), maxLeft),
    width
  }
}

const toggleVesselMenu = async () => {
  isAccountMenuOpen.value = false
  if (isVesselMenuOpen.value) {
    isVesselMenuOpen.value = false
    return
  }
  await nextTick()
  updateVesselMenuPos()
  isVesselMenuOpen.value = true
}

const selectVessel = (vesselId) => {
  currentVesselId.value = vesselId
  isVesselMenuOpen.value = false
  vesselTriggerRef.value?.focus()
}

const handleDocumentClick = (event) => {
  if (isVesselMenuOpen.value) {
    const triggerEl = vesselTriggerRef.value
    const menuEl = document.getElementById('header-vessel-menu')
    if (!triggerEl?.contains(event.target) && !menuEl?.contains(event.target)) {
      isVesselMenuOpen.value = false
    }
  }
  if (isAccountMenuOpen.value) {
    const triggerEl = accountTriggerRef.value
    const menuEl = document.getElementById('header-account-menu')
    if (!triggerEl?.contains(event.target) && !menuEl?.contains(event.target)) {
      isAccountMenuOpen.value = false
    }
  }
}

const handleKeyDown = (event) => {
  if (event.key === 'Escape') {
    if (isVesselMenuOpen.value) {
      isVesselMenuOpen.value = false
      vesselTriggerRef.value?.focus()
    }
    if (isAccountMenuOpen.value) {
      isAccountMenuOpen.value = false
      accountTriggerRef.value?.focus()
    }
  }
}

const handleWindowResize = () => {
  updateVesselMenuPos()
  if (isAccountMenuOpen.value) {
    updateAccountMenuPos()
  }
}

onMounted(() => {
  updateUtcTime()
  timer = setInterval(updateUtcTime, 1000)
  document.addEventListener('click', handleDocumentClick)
  document.addEventListener('keydown', handleKeyDown)
  window.addEventListener('resize', handleWindowResize, { passive: true })
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
  document.removeEventListener('click', handleDocumentClick)
  document.removeEventListener('keydown', handleKeyDown)
  window.removeEventListener('resize', handleWindowResize)
})
</script>

<template>
  <header class="maritime-header" role="banner">
    <!-- Left: Mobile Sidebar Toggle + Brand -->
    <div class="header-left">
      <button
        type="button"
        class="mobile-drawer-btn"
        :aria-label="isMobileMenuOpen ? t('common.header.closeMenu') : t('common.header.openMenu')"
        :aria-expanded="isMobileMenuOpen"
        @click="emit('toggle-mobile-menu')"
      >
        <svg v-if="!isMobileMenuOpen" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <line x1="4" y1="7" x2="20" y2="7"></line>
          <line x1="4" y1="12" x2="20" y2="12"></line>
          <line x1="4" y1="17" x2="20" y2="17"></line>
        </svg>
        <svg v-else viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>

      <div class="brand-zone">
        <img src="/images/logo.png" alt="PUN Project Logo" class="brand-logo-img" />
        <div class="brand-info">
          <span class="brand-name">PUN PROJECT</span>
          <span class="brand-tag">MARITIME OS</span>
        </div>
      </div>
    </div>

    <!-- Quick Vessel / Fleet Selector (Custom Select Popover per choice-controls.md) -->
    <div class="vessel-selector-zone">
      <span class="selector-label">{{ t('common.header.tracking') }}</span>
      <button
        ref="vesselTriggerRef"
        type="button"
        class="vessel-select-trigger"
        :aria-label="t('common.header.selectVesselAria')"
        aria-haspopup="listbox"
        :aria-expanded="isVesselMenuOpen"
        aria-controls="header-vessel-menu"
        @click.stop="toggleVesselMenu"
      >
        <svg class="vessel-ship-icon" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"></path>
          <path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76"></path>
          <path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"></path>
          <path d="M12 10v4"></path>
          <path d="M12 2v3"></path>
        </svg>
        <span class="vessel-trigger-text">{{ selectedVessel.name }} · {{ selectedVessel.speed }}</span>
        <svg :class="['vessel-chevron', { 'is-open': isVesselMenuOpen }]" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </button>
    </div>

    <!-- Header Actions -->
    <div class="header-actions">
      <!-- Cảnh báo thời tiết luồng -->
      <div class="alert-badge" :title="t('common.header.weatherAlert')">
        <span class="pulse-indicator" aria-hidden="true"></span>
        <span class="alert-text-full">{{ t('common.header.weatherAlert') }}</span>
        <span class="alert-text-short">{{ t('common.header.weatherAlertShort') }}</span>
      </div>

      <!-- Đồng hồ chuẩn giờ quốc tế UTC -->
      <div class="utc-clock-badge" :title="t('common.header.utcTitle')">
        {{ utcTime }}
      </div>

      <!-- VI / EN Segmented Toggle Pill -->
      <div class="lang-toggle-pill" role="group" :aria-label="t('common.langAria')">
        <button
          type="button"
          class="lang-btn"
          :class="{ active: currentLocale === 'vi' }"
          :aria-pressed="currentLocale === 'vi'"
          @click="setLocale('vi')"
        >
          VI
        </button>
        <button
          type="button"
          class="lang-btn"
          :class="{ active: currentLocale === 'en' }"
          :aria-pressed="currentLocale === 'en'"
          @click="setLocale('en')"
        >
          EN
        </button>
      </div>

      <!-- Theme Switcher (Icon SVG đồng bộ với LandingHeader) -->
      <button
        type="button"
        class="theme-icon-btn"
        :title="themeTooltip"
        :aria-label="themeTooltip"
        @click="toggleTheme"
      >
        <svg v-if="isDark" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="5"></circle>
          <line x1="12" y1="1" x2="12" y2="3"></line>
          <line x1="12" y1="21" x2="12" y2="23"></line>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
          <line x1="1" y1="12" x2="3" y2="12"></line>
          <line x1="21" y1="12" x2="23" y2="12"></line>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
        </svg>
        <svg v-else viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        </svg>
        <span v-if="isAutoTime" class="realtime-status-dot" aria-hidden="true"></span>
      </button>

      <!-- Profile tài khoản / nút Đăng nhập -->
      <button
        v-if="!isAuthenticated"
        type="button"
        class="header-auth-btn"
        @click="emit('navigate', 'login')"
      >
        {{ t('nav.login') }}
      </button>

      <div v-else class="officer-profile">
        <button
          ref="accountTriggerRef"
          type="button"
          class="officer-profile-trigger"
          :title="`${officerDisplayName} · ${officerRoleText}`"
          :aria-label="t('common.header.accountMenuAria')"
          aria-haspopup="menu"
          :aria-expanded="isAccountMenuOpen"
          aria-controls="header-account-menu"
          @click.stop="toggleAccountMenu"
        >
          <span class="officer-avatar" aria-hidden="true">{{ officerInitials }}</span>
          <span class="officer-meta">
            <span class="officer-name">{{ officerDisplayName }}</span>
            <span class="officer-role">{{ officerRoleText }}</span>
          </span>
          <svg
            :class="['account-chevron', { 'is-open': isAccountMenuOpen }]"
            viewBox="0 0 24 24"
            width="14"
            height="14"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
      </div>
    </div>

    <!-- Portal: Account Dropdown Menu -->
    <Teleport to="body">
      <Transition name="vessel-popover">
        <div
          v-if="isAccountMenuOpen && isAuthenticated"
          id="header-account-menu"
          class="account-popover-menu"
          role="menu"
          :aria-label="t('common.header.accountMenuAria')"
          :style="{
            top: `${accountMenuPos.top}px`,
            right: `${accountMenuPos.right}px`
          }"
        >
          <div class="account-summary">
            <div class="account-summary-head">
              <span class="account-summary-name">{{ officerDisplayName }}</span>
              <span class="account-portal-badge">{{ headerPortalLabel }}</span>
            </div>
            <span class="account-summary-email">{{ session?.email }}</span>
          </div>

          <hr class="account-menu-divider" />

          <button
            type="button"
            role="menuitem"
            class="account-menu-item"
            @click="handleAccountAction('intro')"
          >
            {{ t('common.header.goToIntro') }}
          </button>

          <button
            type="button"
            role="menuitem"
            class="account-menu-item"
            @click="handleAccountAction('login')"
          >
            {{ t('common.header.switchPortal') }}
          </button>

          <hr class="account-menu-divider" />

          <button
            type="button"
            role="menuitem"
            class="account-menu-item account-menu-logout"
            @click="handleAccountAction('logout')"
          >
            {{ t('common.header.logout') }}
          </button>
        </div>
      </Transition>
    </Teleport>

    <!-- Portal: Vessel Select Popover -->
    <Teleport to="body">
      <Transition name="vessel-popover">
        <div
          v-if="isVesselMenuOpen"
          id="header-vessel-menu"
          class="vessel-popover-menu"
          role="listbox"
          :aria-label="t('common.header.selectVesselAria')"
          :style="{
            top: `${vesselMenuPos.top}px`,
            left: `${vesselMenuPos.left}px`,
            width: `${vesselMenuPos.width}px`
          }"
        >
          <button
            v-for="v in vessels"
            :key="v.id"
            type="button"
            role="option"
            :aria-selected="v.id === currentVesselId"
            :class="['vessel-option-row', { selected: v.id === currentVesselId }]"
            @click="selectVessel(v.id)"
          >
            <div class="vessel-option-main">
              <span class="vessel-option-name">{{ v.name }}</span>
              <span class="vessel-option-sub">{{ v.imo }} · {{ v.eta }}</span>
            </div>
            <span class="vessel-option-speed">{{ v.speed }}</span>
          </button>
        </div>
      </Transition>
    </Teleport>
  </header>
</template>

<style scoped>
.maritime-header {
  height: 64px;
  flex-shrink: 0;
  background-color: var(--surface);
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1rem;
  gap: 0.75rem;
  position: relative;
  z-index: 100;
  user-select: none;
  min-width: 0;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  min-width: 0;
  flex-shrink: 0;
}

.mobile-drawer-btn {
  display: none;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  border: 1px solid var(--border-strong);
  background: var(--surface);
  color: var(--foreground);
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  outline: none;
  transition: background-color 0.15s ease;
}

.mobile-drawer-btn:hover {
  background: var(--button-hover-surface);
}

.brand-zone {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  min-width: 0;
}

.brand-logo-img {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  object-fit: contain;
  display: block;
  flex-shrink: 0;
}

.brand-info {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-width: 0;
}

.brand-name {
  font-weight: 700;
  font-size: 1rem;
  letter-spacing: 0;
  color: var(--foreground);
  white-space: nowrap;
}

.brand-tag {
  font-size: var(--text-badge, 0.6875rem);
  font-weight: 700;
  padding: 2px 6px;
  border-radius: var(--radius-sm, 6px);
  background-color: var(--neutral-bg);
  color: var(--neutral);
  letter-spacing: 0.05em;
  white-space: nowrap;
  flex-shrink: 0;
}

/* Vessel Quick Selector */
.vessel-selector-zone {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-width: 0;
}

.selector-label {
  font-size: 0.75rem;
  color: var(--muted);
  font-weight: 500;
  white-space: nowrap;
}

.vessel-select-trigger {
  height: 36px;
  max-width: 260px;
  padding: 0 0.75rem;
  border-radius: 8px;
  border: 1px solid var(--border-strong);
  background-color: var(--surface);
  color: var(--foreground);
  font-family: var(--font-sans);
  font-size: 0.8125rem;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  outline: none;
  min-width: 0;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.vessel-select-trigger[aria-expanded="true"] {
  border-color: var(--border-focus);
  box-shadow: 0 0 0 2px var(--ring-focus);
}

.vessel-ship-icon {
  color: var(--primary);
  flex-shrink: 0;
}

.vessel-trigger-text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
}

.vessel-chevron {
  color: var(--muted);
  flex-shrink: 0;
  transition: transform 0.15s ease;
}

.vessel-chevron.is-open {
  transform: rotate(180deg);
}

/* Actions */
.header-actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;
}

.alert-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  height: 32px;
  padding: 0 0.75rem;
  border-radius: 9999px;
  background-color: var(--error-bg);
  color: var(--error-strong);
  border: 1px solid var(--error-border);
  font-size: 0.75rem;
  font-weight: 600;
  white-space: nowrap;
  flex-shrink: 0;
}

.alert-text-short {
  display: none;
}

.pulse-indicator {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: var(--error);
  flex-shrink: 0;
  animation: pulse-red 1.8s infinite;
}

@keyframes pulse-red {
  0% { box-shadow: 0 0 0 0 rgba(251, 44, 54, 0.55); }
  70% { box-shadow: 0 0 0 5px rgba(251, 44, 54, 0); }
  100% { box-shadow: 0 0 0 0 rgba(251, 44, 54, 0); }
}

.utc-clock-badge {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-size: 0.75rem;
  font-weight: 600;
  height: 32px;
  padding: 0 0.625rem;
  display: inline-flex;
  align-items: center;
  background-color: var(--background);
  border: 1px solid var(--border);
  border-radius: 8px;
  color: var(--muted);
  letter-spacing: 0.04em;
  white-space: nowrap;
  flex-shrink: 0;
}

.lang-toggle-pill {
  display: inline-flex;
  align-items: center;
  background-color: var(--background);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 2px;
  height: 32px;
  gap: 2px;
  flex-shrink: 0;
}

.lang-btn {
  border: none;
  background: transparent;
  padding: 0 7px;
  height: 26px;
  font-size: 0.75rem;
  font-weight: 600;
  border-radius: 6px;
  color: var(--muted);
  cursor: pointer;
  line-height: 1;
  outline: none;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.lang-btn:hover:not(.active) {
  color: var(--foreground);
}

.lang-btn.active {
  background-color: var(--surface);
  color: var(--foreground);
  box-shadow: var(--shadow-segment-thumb);
}

.theme-icon-btn {
  position: relative;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background-color: var(--background);
  color: var(--foreground);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  outline: none;
  transition: background-color 0.15s ease;
}

.theme-icon-btn:hover {
  background-color: var(--item-hover);
}

.realtime-status-dot {
  position: absolute;
  top: 6px;
  right: 6px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background-color: var(--primary);
  box-shadow: 0 0 0 1.5px var(--surface);
}

.officer-profile {
  display: flex;
  align-items: center;
  padding-left: 0.625rem;
  border-left: 1px solid var(--border);
  flex-shrink: 0;
}

.officer-profile-trigger {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 4px 8px 4px 4px;
  border-radius: 10px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--foreground);
  cursor: pointer;
  outline: none;
  text-align: left;
  transition: background-color 0.15s ease, border-color 0.15s ease;
}

.officer-profile-trigger:hover {
  background-color: var(--secondary);
}

.officer-profile-trigger:focus-visible,
.header-auth-btn:focus-visible {
  outline: 2px solid var(--border-focus);
  outline-offset: 2px;
}

.header-auth-btn {
  height: 36px;
  min-height: 36px;
  padding: 0 0.875rem;
  border-radius: 8px;
  border: 1px solid var(--primary-btn-bg, var(--primary));
  background: var(--primary-btn-bg, var(--primary));
  color: var(--primary-foreground);
  font-family: var(--font-sans);
  font-size: var(--text-body-sm);
  font-weight: var(--font-medium);
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
}

.header-auth-btn:hover {
  background: var(--primary-btn-hover, var(--primary-hover));
}

.account-chevron {
  color: var(--muted);
  transition: transform 0.15s ease;
  flex-shrink: 0;
}

.account-chevron.is-open {
  transform: rotate(180deg);
}

.officer-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: var(--primary-light);
  color: var(--primary-text, var(--primary));
  border: 1px solid color-mix(in srgb, var(--primary) 24%, transparent);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.8125rem;
  flex-shrink: 0;
}

.officer-meta {
  display: flex;
  flex-direction: column;
  gap: 1px;
  max-width: 170px;
}

.officer-name {
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--foreground);
  line-height: 1.2;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.officer-role {
  font-size: 0.6875rem;
  color: var(--muted);
  line-height: 1.2;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Responsive Breakpoints */
@media (max-width: 1359px) {
  .alert-text-full {
    display: none;
  }

  .alert-text-short {
    display: inline;
  }
}

@media (max-width: 1179px) {
  .selector-label {
    display: none;
  }

  .officer-meta {
    max-width: 145px;
  }

  .vessel-select-trigger {
    max-width: 210px;
  }
}

@media (max-width: 1023px) {
  .mobile-drawer-btn {
    display: inline-flex;
  }
}

@media (max-width: 959px) {
  .officer-meta {
    display: none;
  }
}

@media (max-width: 899px) {
  .alert-badge {
    display: none;
  }
}

@media (max-width: 767px) {
  .vessel-selector-zone {
    display: none;
  }
}

@media (max-width: 559px) {
  .maritime-header {
    padding: 0 0.75rem;
    gap: 0.5rem;
  }

  .brand-tag,
  .utc-clock-badge {
    display: none;
  }

  .officer-profile {
    padding-left: 0;
    border-left: none;
  }
}
</style>

<style>
.vessel-popover-menu {
  position: fixed;
  z-index: 260;
  max-width: calc(100vw - 24px);
  border-radius: 16px;
  border: 1px solid var(--border);
  background: var(--surface-overlay);
  padding: 4px;
  box-shadow: var(--elevation-popover);
  display: flex;
  flex-direction: column;
  gap: 4px;
  transform-origin: top left;
}

.vessel-option-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  min-height: 44px;
  padding: 6px 12px;
  border-radius: 12px;
  border: none;
  background: transparent;
  color: var(--foreground);
  font-family: var(--font-sans);
  text-align: left;
  cursor: pointer;
  outline: none;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.vessel-option-row:hover,
.vessel-option-row:focus-visible {
  background: var(--item-hover);
}

.vessel-option-row.selected {
  background: var(--primary-light);
  color: var(--primary);
}

.vessel-option-main {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.vessel-option-name {
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.25;
}

.vessel-option-sub {
  font-size: 0.75rem;
  color: var(--muted);
  line-height: 1.25;
}

.vessel-option-speed {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-size: 0.75rem;
  font-weight: 600;
  flex-shrink: 0;
}

.account-popover-menu {
  position: fixed;
  z-index: 260;
  width: 248px;
  max-width: calc(100vw - 24px);
  border-radius: 16px;
  border: 1px solid var(--border);
  background: var(--surface-overlay);
  padding: 4px;
  box-shadow: var(--elevation-popover);
  display: flex;
  flex-direction: column;
  gap: 4px;
  transform-origin: top right;
}

.account-summary {
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.account-summary-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.account-summary-name {
  font-size: var(--text-body-sm);
  font-weight: var(--font-semibold);
  color: var(--foreground);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.account-portal-badge {
  font-family: var(--font-mono);
  font-size: var(--text-badge);
  font-weight: var(--font-bold);
  padding: 2px 6px;
  border-radius: var(--radius-sm);
  background: var(--primary-light);
  color: var(--primary-text, var(--primary));
  white-space: nowrap;
  flex-shrink: 0;
}

.account-summary-email {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.account-menu-divider {
  border: none;
  border-top: 1px solid var(--border);
  margin: 2px 4px;
}

.account-menu-item {
  display: flex;
  align-items: center;
  width: 100%;
  min-height: 40px;
  padding: 0 12px;
  border-radius: 12px;
  border: none;
  background: transparent;
  color: var(--foreground);
  font-family: var(--font-sans);
  font-size: var(--text-body-sm);
  font-weight: var(--font-medium);
  text-align: left;
  cursor: pointer;
  outline: none;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.account-menu-item:hover,
.account-menu-item:focus-visible {
  background: var(--item-hover);
}

.account-menu-logout {
  color: var(--danger);
}

.account-menu-logout:hover,
.account-menu-logout:focus-visible {
  background: var(--danger-bg);
  color: var(--danger);
}

.vessel-popover-enter-active {
  transition: opacity 150ms ease-out, transform 150ms ease-out;
}
.vessel-popover-leave-active {
  transition: opacity 100ms ease-in, transform 100ms ease-in;
}
.vessel-popover-enter-from {
  opacity: 0;
  transform: scale(0.96) translateY(-4px);
}
.vessel-popover-leave-to {
  opacity: 0;
  transform: scale(0.96);
}
</style>
