<script setup>
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from 'vue'
import { useTheme } from '@/composables/useTheme'
import { useI18n } from '@/composables/useI18n'
import { useSession } from '@/features/auth/composables/useSession'

const props = defineProps({
  activeSection: {
    type: String,
    default: 'hero'
  }
})

const emit = defineEmits(['open-dashboard'])
const { isDark, toggleTheme, themeTooltip, isAutoTime } = useTheme()
const { currentLocale, setLocale, t } = useI18n()
const { isAuthenticated, session, activePortalMeta, defaultWorkspaceTab, clearSession } = useSession()

const headerPortalLabel = computed(() => {
  return t(activePortalMeta.value.labelKey) || activePortalMeta.value.fallbackLabel
})

const handleHeaderLogout = () => {
  clearSession()
  closeAllMenus()
  emit('open-dashboard', 'login')
}

const NAV_ITEMS = [
  { id: 'hero', kind: 'anchor', href: '#hero', labelKey: 'nav.overview', sectionIds: ['hero'] },
  { id: 'capabilities', kind: 'anchor', href: '#capabilities', labelKey: 'nav.capabilities', sectionIds: ['challenges', 'capabilities'] },
  { id: 'features', kind: 'anchor', href: '#features', labelKey: 'nav.features', sectionIds: ['features', 'metrics'] },
  { id: 'design-system', kind: 'route', target: 'design-system', labelKey: 'nav.designSystem' },
  { id: 'standards', kind: 'anchor', href: '#standards', labelKey: 'nav.standards', sectionIds: ['standards', 'testimonials', 'faq', 'cta'] },
  { id: 'map', kind: 'route', target: 'map', labelKey: 'nav.liveMap' },
  { id: 'twin3d', kind: 'route', target: 'twin3d', labelKey: 'nav.twin3d' }
]

const headerBarRef = ref(null)
const headerInnerRef = ref(null)
const brandRef = ref(null)
const actionsRef = ref(null)
const measureStripRef = ref(null)
const moreBtnRef = ref(null)
const mobileBtnRef = ref(null)

const visibleCount = ref(NAV_ITEMS.length)
const isMoreOpen = ref(false)
const isMobileMenuOpen = ref(false)
const moreMenuPos = ref({ top: 88, left: 0 })

const visibleNavItems = computed(() => NAV_ITEMS.slice(0, visibleCount.value))
const overflowNavItems = computed(() => NAV_ITEMS.slice(visibleCount.value))

const isNavItemActive = (item) => {
  if (item.kind !== 'anchor' || !item.sectionIds) return false
  return item.sectionIds.includes(props.activeSection)
}

const isAnyOverflowActive = computed(() => overflowNavItems.value.some(isNavItemActive))

const closeAllMenus = () => {
  isMoreOpen.value = false
  isMobileMenuOpen.value = false
}

const handleNavClick = (item) => {
  closeAllMenus()
  if (item.kind === 'route') {
    emit('open-dashboard', item.target)
  } else if (item.kind === 'anchor') {
    const el = document.getElementById(item.id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }
}

const handleDashboardAction = (target) => {
  closeAllMenus()
  emit('open-dashboard', target)
}

const updateMoreMenuPosition = () => {
  if (!moreBtnRef.value) return
  const rect = moreBtnRef.value.getBoundingClientRect()
  const menuWidth = 220
  const maxLeft = Math.max(12, window.innerWidth - menuWidth - 12)
  moreMenuPos.value = {
    top: Math.round(rect.bottom + 8),
    left: Math.min(Math.round(rect.left), maxLeft)
  }
}

const toggleMoreMenu = async () => {
  isMobileMenuOpen.value = false
  if (isMoreOpen.value) {
    isMoreOpen.value = false
    return
  }
  await nextTick()
  updateMoreMenuPosition()
  isMoreOpen.value = true
}

const toggleMobileMenu = () => {
  isMoreOpen.value = false
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const calculateVisibleNav = () => {
  if (typeof window === 'undefined') return
  if (window.innerWidth < 900) {
    visibleCount.value = 0
    isMoreOpen.value = false
    return
  }

  isMobileMenuOpen.value = false

  const innerEl = headerInnerRef.value
  const brandEl = brandRef.value
  const actionsEl = actionsRef.value
  const stripEl = measureStripRef.value
  if (!innerEl || !brandEl || !actionsEl || !stripEl) return

  const innerStyle = getComputedStyle(innerEl)
  const padX = parseFloat(innerStyle.paddingLeft) + parseFloat(innerStyle.paddingRight)
  // Dự phòng khoảng 24px cho hai gap giữa brand - nav - actions
  const available = innerEl.clientWidth - padX - brandEl.offsetWidth - actionsEl.offsetWidth - 24

  const itemEls = stripEl.querySelectorAll('[data-measure-item]')
  const moreEl = stripEl.querySelector('[data-measure-more]')
  const moreWidth = moreEl ? moreEl.offsetWidth + 4 : 84

  const widths = [...itemEls].map((el) => el.offsetWidth)
  const itemGap = 2
  const totalAll = widths.reduce((sum, w, idx) => sum + w + (idx > 0 ? itemGap : 0), 0)

  if (totalAll <= available) {
    visibleCount.value = NAV_ITEMS.length
    isMoreOpen.value = false
    return
  }

  const budgetForItems = available - moreWidth
  let used = 0
  let count = 0
  for (let i = 0; i < widths.length; i++) {
    const nextWidth = widths[i] + (i > 0 ? itemGap : 0)
    if (used + nextWidth <= budgetForItems) {
      used += nextWidth
      count++
    } else {
      break
    }
  }

  visibleCount.value = count
  if (isMoreOpen.value) {
    nextTick(updateMoreMenuPosition)
  }
}

const handleDocumentClick = (event) => {
  if (isMoreOpen.value) {
    const clickedMoreBtn = moreBtnRef.value?.contains(event.target)
    const morePanel = document.getElementById('landing-more-menu')
    if (!clickedMoreBtn && !morePanel?.contains(event.target)) {
      isMoreOpen.value = false
    }
  }
}

const handleKeyDown = (event) => {
  if (event.key === 'Escape') {
    if (isMoreOpen.value) {
      isMoreOpen.value = false
      moreBtnRef.value?.focus()
    }
    if (isMobileMenuOpen.value) {
      isMobileMenuOpen.value = false
      mobileBtnRef.value?.focus()
    }
  }
}

let resizeObserver = null

onMounted(async () => {
  await nextTick()
  calculateVisibleNav()
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => calculateVisibleNav())
  }
  if (typeof ResizeObserver !== 'undefined' && headerInnerRef.value) {
    resizeObserver = new ResizeObserver(() => {
      calculateVisibleNav()
    })
    resizeObserver.observe(headerInnerRef.value)
  }
  window.addEventListener('resize', calculateVisibleNav, { passive: true })
  document.addEventListener('click', handleDocumentClick)
  document.addEventListener('keydown', handleKeyDown)
})

onUnmounted(() => {
  if (resizeObserver) resizeObserver.disconnect()
  window.removeEventListener('resize', calculateVisibleNav)
  document.removeEventListener('click', handleDocumentClick)
  document.removeEventListener('keydown', handleKeyDown)
})

watch(currentLocale, async () => {
  await nextTick()
  calculateVisibleNav()
})
</script>

<template>
  <header ref="headerBarRef" class="landing-header-bar" role="banner">
    <div ref="headerInnerRef" class="header-inner">
      <!-- Brand / Logo -->
      <a ref="brandRef" href="#hero" class="brand" aria-label="PUN Project Trang chủ" @click.prevent="handleNavClick(NAV_ITEMS[0])">
        <img src="/images/logo.png" alt="PUN Project Logo" class="brand-logo-img" />
        <span class="brand-name">PUN Project</span>
      </a>

      <!-- Dải đo ẩn để tính chính xác chiều rộng các mục nav theo ngôn ngữ (không ảnh hưởng layout) -->
      <div ref="measureStripRef" class="nav-measure-strip" aria-hidden="true">
        <span v-for="item in NAV_ITEMS" :key="`m-${item.id}`" data-measure-item class="nav-measure-item">
          {{ t(item.labelKey) }}
        </span>
        <span data-measure-more class="nav-measure-item nav-measure-more">
          <span>{{ t('nav.more') }}</span>
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </div>

      <!-- Desktop Inline Navigation + Overflow "Thêm ▾" -->
      <nav class="header-nav" aria-label="Điều hướng chính">
        <template v-for="item in visibleNavItems" :key="item.id">
          <a
            v-if="item.kind === 'anchor'"
            :href="item.href"
            :class="['nav-link-item', { active: isNavItemActive(item) }]"
            :aria-current="isNavItemActive(item) ? 'location' : undefined"
            @click.prevent="handleNavClick(item)"
          >
            {{ t(item.labelKey) }}
          </a>
          <button
            v-else
            type="button"
            class="nav-btn-item"
            @click="handleNavClick(item)"
          >
            {{ t(item.labelKey) }}
          </button>
        </template>

        <button
          v-if="overflowNavItems.length > 0"
          ref="moreBtnRef"
          type="button"
          :class="['nav-btn-item nav-more-btn', { active: isMoreOpen || isAnyOverflowActive }]"
          aria-haspopup="menu"
          :aria-expanded="isMoreOpen"
          aria-controls="landing-more-menu"
          @click.stop="toggleMoreMenu"
        >
          <span>{{ t('nav.more') }}</span>
          <svg
            :class="['more-chevron', { 'is-open': isMoreOpen }]"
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
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
      </nav>

      <!-- Right Utility Actions Cluster -->
      <div ref="actionsRef" class="utility-actions">
        <!-- GitHub Link Icon -->
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          class="icon-action-btn desktop-only-util"
          :title="t('common.gitHubRepo')"
          aria-label="GitHub"
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
          </svg>
        </a>

        <!-- VI / EN Segmented Toggle Pill -->
        <div class="lang-toggle-pill desktop-only-util" role="group" :aria-label="t('common.langAria')">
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

        <!-- Dark / Light Mode Toggle Button -->
        <button
          type="button"
          class="icon-action-btn theme-btn desktop-only-util"
          :class="{ 'is-auto': isAutoTime }"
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

        <!-- Trạng thái Đăng nhập / Người dùng hiện tại (Đồng bộ phiên làm việc) -->
        <button
          v-if="!isAuthenticated"
          type="button"
          class="btn-header-login tablet-up-util"
          @click="handleDashboardAction('login')"
        >
          {{ t('nav.login') }}
        </button>

        <button
          v-else
          type="button"
          class="header-session-pill tablet-up-util"
          :title="`${session.displayName} (${session.email}) · ${headerPortalLabel}`"
          @click="handleDashboardAction(defaultWorkspaceTab)"
        >
          <span class="session-pill-avatar" aria-hidden="true">{{ session.initials }}</span>
          <span class="session-pill-text">{{ headerPortalLabel }}</span>
        </button>

        <!-- CTA Button chuẩn evondevKit -->
        <button
          type="button"
          class="btn-header-cta"
          @click="handleDashboardAction(isAuthenticated ? defaultWorkspaceTab : 'workspace')"
        >
          <span>{{ isAuthenticated ? t('nav.workspace') : t('nav.enterVts') }}</span>
          <span class="cta-arrow" aria-hidden="true">→</span>
        </button>

        <!-- Nút mở Menu Mobile (< 900px) -->
        <button
          ref="mobileBtnRef"
          type="button"
          class="icon-action-btn mobile-menu-btn"
          :aria-label="isMobileMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')"
          :aria-expanded="isMobileMenuOpen"
          aria-controls="landing-mobile-menu"
          @click="toggleMobileMenu"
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
      </div>
    </div>

    <!-- Portal: Desktop Overflow Dropdown ("Thêm ▾") -->
    <Teleport to="body">
      <Transition name="popover-fade">
        <div
          v-if="isMoreOpen && overflowNavItems.length > 0"
          id="landing-more-menu"
          class="floating-dropdown-menu"
          role="menu"
          :style="{ top: `${moreMenuPos.top}px`, left: `${moreMenuPos.left}px` }"
        >
          <template v-for="item in overflowNavItems" :key="`ov-${item.id}`">
            <a
              v-if="item.kind === 'anchor'"
              :href="item.href"
              role="menuitem"
              :class="['dropdown-menu-item', { active: isNavItemActive(item) }]"
              @click.prevent="handleNavClick(item)"
            >
              {{ t(item.labelKey) }}
            </a>
            <button
              v-else
              type="button"
              role="menuitem"
              class="dropdown-menu-item"
              @click="handleNavClick(item)"
            >
              {{ t(item.labelKey) }}
            </button>
          </template>
        </div>
      </Transition>
    </Teleport>

    <!-- Portal: Mobile / Tablet Navigation Panel (< 900px) -->
    <Teleport to="body">
      <Transition name="overlay-fade">
        <div
          v-if="isMobileMenuOpen"
          class="mobile-menu-backdrop"
          aria-hidden="true"
          @click="isMobileMenuOpen = false"
        ></div>
      </Transition>

      <Transition name="mobile-panel-slide">
        <div
          v-if="isMobileMenuOpen"
          id="landing-mobile-menu"
          class="mobile-menu-panel"
          role="dialog"
          aria-modal="true"
          :aria-label="t('nav.navigationTitle')"
        >
          <div class="mobile-menu-group">
            <div class="mobile-menu-heading">{{ t('nav.navigationTitle') }}</div>
            <template v-for="item in NAV_ITEMS" :key="`mob-${item.id}`">
              <a
                v-if="item.kind === 'anchor'"
                :href="item.href"
                :class="['mobile-menu-item', { active: isNavItemActive(item) }]"
                :aria-current="isNavItemActive(item) ? 'location' : undefined"
                @click.prevent="handleNavClick(item)"
              >
                <span>{{ t(item.labelKey) }}</span>
              </a>
              <button
                v-else
                type="button"
                class="mobile-menu-item"
                @click="handleNavClick(item)"
              >
                <span>{{ t(item.labelKey) }}</span>
              </button>
            </template>
          </div>

          <hr class="mobile-menu-divider" />

          <div class="mobile-menu-group">
            <div class="mobile-menu-heading">{{ t('nav.preferencesTitle') }}</div>
            <div class="mobile-pref-row">
              <span class="mobile-pref-label">{{ t('common.langAria') }}</span>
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
            </div>

            <button type="button" class="mobile-menu-item" @click="toggleTheme">
              <span>{{ isDark ? t('common.themeLightTitle') : t('common.themeDarkTitle') }}</span>
              <span class="mobile-item-meta">{{ isDark ? t('common.themeDark') : t('common.themeLight') }}</span>
            </button>

            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              class="mobile-menu-item"
              @click="isMobileMenuOpen = false"
            >
              <span>{{ t('common.gitHubRepo') }}</span>
              <span class="mobile-item-meta" aria-hidden="true">↗</span>
            </a>
          </div>

          <hr class="mobile-menu-divider" />

          <div class="mobile-menu-actions">
            <button
              v-if="!isAuthenticated"
              type="button"
              class="mobile-btn-login"
              @click="handleDashboardAction('login')"
            >
              {{ t('nav.login') }}
            </button>
            <button
              v-else
              type="button"
              class="mobile-btn-logout"
              @click="handleHeaderLogout"
            >
              {{ t('common.header.logout') }} ({{ session.initials }})
            </button>
            <button
              type="button"
              class="mobile-btn-cta"
              @click="handleDashboardAction(isAuthenticated ? defaultWorkspaceTab : 'workspace')"
            >
              <span>{{ isAuthenticated ? t('nav.workspace') : t('nav.enterVts') }}</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </Transition>
    </Teleport>
  </header>
</template>

<style scoped>
/* Thanh Header Kiểu 3: Floating Island Dock (DESIGN.md)
   - Bo góc 16px (rounded-2xl), menu bên trong 8px (góc đồng tâm M19: 16 = 8 + 8)
   - Kính mờ blur(20px) (P8)
*/
.landing-header-bar {
  position: sticky;
  top: 14px;
  z-index: 50;
  width: calc(100% - 2rem);
  max-width: 1280px;
  height: 64px;
  margin: 0 auto;
  background: color-mix(in srgb, var(--surface) 88%, transparent);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  border: 1px solid var(--border);
  border-radius: 16px;
  box-shadow: var(--elevation-popover);
  display: flex;
  align-items: center;
  user-select: none;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

.header-inner {
  position: relative;
  width: 100%;
  height: 100%;
  padding: 0 0.75rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  min-width: 0;
}

/* Brand */
.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.625rem;
  text-decoration: none;
  flex-shrink: 0;
  border-radius: 8px;
}

.brand-logo-img {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  object-fit: contain;
  display: block;
  flex-shrink: 0;
}

.brand-name {
  font-family: var(--font-sans);
  font-size: var(--text-card-title);
  font-weight: var(--font-bold);
  color: var(--foreground);
  letter-spacing: 0;
  line-height: 1.25;
  white-space: nowrap;
}

/* Hidden measurement strip (off-flow, mirrors .header-nav typography) */
.nav-measure-strip {
  position: absolute;
  left: 0;
  top: 0;
  visibility: hidden;
  pointer-events: none;
  height: 0;
  overflow: hidden;
  display: flex;
  align-items: center;
  gap: 2px;
  white-space: nowrap;
}

/* Nav Links - Thoáng đãng, cùng font-weight 500 tránh nhảy hàng (N1) */
.header-nav {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2px;
}

.nav-link-item,
.nav-btn-item,
.nav-measure-item {
  height: 36px;
  padding: 0 0.55rem;
  border-radius: 8px;
  font-family: var(--font-sans);
  font-size: var(--text-body-sm);
  font-weight: var(--font-medium);
  color: color-mix(in srgb, var(--foreground) 72%, transparent);
  text-decoration: none;
  background: transparent;
  border: none;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  transition: background-color 0.15s ease, color 0.15s ease;
  white-space: nowrap;
  flex-shrink: 0;
}

.nav-link-item:hover,
.nav-btn-item:hover {
  color: var(--foreground);
  background: var(--secondary);
}

.brand:focus-visible,
.nav-link-item:focus-visible,
.nav-btn-item:focus-visible,
.icon-action-btn:focus-visible,
.lang-btn:focus-visible,
.btn-header-login:focus-visible,
.header-session-pill:focus-visible,
.mobile-btn-logout:focus-visible,
.btn-header-cta:focus-visible {
  outline: 2px solid var(--border-focus);
  outline-offset: 2px;
}

.nav-link-item.active,
.nav-btn-item.active {
  color: var(--primary-text, var(--primary));
  background: var(--primary-light);
}

.more-chevron {
  transition: transform 0.15s ease;
  flex-shrink: 0;
}

.more-chevron.is-open {
  transform: rotate(180deg);
}

/* Right Utility Actions Cluster */
.utility-actions {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  flex-shrink: 0;
}

.icon-action-btn {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  color: color-mix(in srgb, var(--foreground) 72%, transparent);
  background: transparent;
  border: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  text-decoration: none;
  transition: background-color 0.15s ease, color 0.15s ease;
  position: relative;
  flex-shrink: 0;
}

.icon-action-btn:hover {
  color: var(--foreground);
  background: var(--secondary);
}

.realtime-status-dot {
  position: absolute;
  top: 7px;
  right: 7px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background-color: var(--primary);
  box-shadow: 0 0 0 1.5px var(--surface);
}

/* VI / EN Segmented Toggle Pill */
.lang-toggle-pill {
  height: 38px;
  padding: 2px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--background);
  display: inline-flex;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
}

.lang-btn {
  padding: 0 8px;
  min-width: 32px;
  min-height: 30px;
  height: 32px;
  border-radius: 6px;
  border: none;
  background: transparent;
  color: var(--muted);
  font-family: var(--font-sans);
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
  line-height: 1;
}

.lang-btn:hover:not(.active) {
  color: var(--foreground);
}

.lang-btn.active {
  background: var(--surface);
  color: var(--foreground);
  box-shadow: var(--shadow-segment-thumb);
}

/* Nút Đăng nhập (Outline button chuẩn I1) */
.btn-header-login {
  height: 36px;
  min-height: 36px;
  padding: 0 0.875rem;
  border-radius: 8px;
  border: 1px solid var(--border-strong);
  background: var(--surface);
  color: var(--foreground);
  font-family: var(--font-sans);
  font-size: var(--text-body-sm);
  font-weight: var(--font-medium);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  transition: background-color 0.15s ease;
}

.btn-header-login:hover {
  background: var(--button-hover-surface);
}

.header-session-pill {
  height: 36px;
  min-height: 36px;
  padding: 0 0.65rem 0 0.35rem;
  border-radius: 9999px;
  border: 1px solid var(--border);
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-sans);
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  transition: background-color 0.15s ease;
}

.header-session-pill:hover {
  background: var(--secondary);
}

.session-pill-avatar {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--primary-light);
  color: var(--primary-text, var(--primary));
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: var(--text-badge);
  font-weight: var(--font-bold);
}

/* CTA Button chuẩn evondevKit */
.btn-header-cta {
  height: 36px;
  min-height: 36px;
  padding: 0 0.9rem;
  border-radius: var(--radius-md, 10px);
  border: 1px solid transparent;
  background: var(--primary-btn-bg, var(--primary));
  color: var(--primary-foreground);
  font-family: var(--font-sans);
  font-size: var(--text-body-sm);
  font-weight: var(--font-medium);
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  transition: background-color 0.15s ease;
}

.btn-header-cta:hover {
  background: var(--primary-btn-hover, var(--primary-hover));
}

.cta-arrow {
  font-size: var(--text-body-sm);
  line-height: 1;
}

.mobile-menu-btn {
  display: none;
  border: 1px solid var(--border-strong);
  background: var(--surface);
  color: var(--foreground);
}

.mobile-menu-btn:hover {
  background: var(--button-hover-surface);
}

/* Responsive Breakpoints */
@media (max-width: 899px) {
  .header-nav {
    display: none;
  }

  .mobile-menu-btn {
    display: inline-flex;
  }
}

@media (max-width: 719px) {
  .landing-header-bar {
    top: 10px;
    width: calc(100% - 1.5rem);
    height: 58px;
  }

  .header-inner {
    padding: 0 0.5rem 0 0.625rem;
    gap: 0.5rem;
  }

  .brand-logo-img {
    width: 32px;
    height: 32px;
  }

  .brand-name {
    font-size: var(--text-body);
  }

  .desktop-only-util,
  .tablet-up-util {
    display: none;
  }

  .btn-header-cta {
    padding: 0 0.75rem;
    font-size: var(--text-caption);
  }
}
</style>

<!-- Portal styles for dropdown & mobile panel (unscoped for Teleport to body) -->
<style>
.floating-dropdown-menu {
  position: fixed;
  z-index: 200;
  min-width: 210px;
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

.dropdown-menu-item {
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
  text-decoration: none;
  cursor: pointer;
  outline: none;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.dropdown-menu-item:hover,
.dropdown-menu-item:focus-visible {
  background: var(--item-hover);
}

.dropdown-menu-item.active {
  background: var(--primary-light);
  color: var(--primary-text, var(--primary));
}

.mobile-menu-backdrop {
  position: fixed;
  inset: 0;
  z-index: 190;
  background: rgba(0, 0, 0, 0.25);
}

.mobile-menu-panel {
  position: fixed;
  top: 78px;
  left: 12px;
  right: 12px;
  z-index: 200;
  max-width: 440px;
  margin-left: auto;
  max-height: calc(100dvh - 94px);
  overflow-y: auto;
  border-radius: 16px;
  border: 1px solid var(--border);
  background: var(--surface-overlay);
  box-shadow: var(--elevation-modal);
  padding: 6px 0;
  transform-origin: top right;
}

.mobile-menu-group {
  padding: 4px 6px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.mobile-menu-heading {
  padding: 6px 12px 2px;
  font-family: var(--font-sans);
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  text-transform: uppercase;
  letter-spacing: var(--tracking-wide);
  color: var(--muted);
}

.mobile-menu-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  min-height: 44px;
  padding: 0 12px;
  border-radius: 12px;
  border: none;
  background: transparent;
  color: var(--foreground);
  font-family: var(--font-sans);
  font-size: var(--text-body-sm);
  font-weight: var(--font-medium);
  text-align: left;
  text-decoration: none;
  cursor: pointer;
  outline: none;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.mobile-menu-item:hover,
.mobile-menu-item:focus-visible {
  background: var(--item-hover);
}

.mobile-menu-item.active {
  background: var(--primary-light);
  color: var(--primary-text, var(--primary));
}

.mobile-item-meta {
  font-size: var(--text-xs);
  color: var(--muted);
}

.mobile-menu-divider {
  border: none;
  border-top: 1px solid var(--border);
  margin: 4px 0;
}

.mobile-pref-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 44px;
  padding: 0 12px;
}

.mobile-pref-label {
  font-family: var(--font-sans);
  font-size: var(--text-body-sm);
  font-weight: var(--font-medium);
  color: var(--foreground);
}

.mobile-pref-row .lang-toggle-pill {
  height: 38px;
  padding: 2px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--background);
  display: inline-flex;
  align-items: center;
  gap: 2px;
}

.mobile-pref-row .lang-btn {
  padding: 0 8px;
  min-width: 32px;
  height: 32px;
  border-radius: 6px;
  border: none;
  background: transparent;
  color: var(--muted);
  font-family: var(--font-sans);
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  cursor: pointer;
}

.mobile-pref-row .lang-btn.active {
  background: var(--surface);
  color: var(--foreground);
  box-shadow: var(--shadow-segment-thumb);
}

.mobile-menu-actions {
  padding: 8px 12px 6px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.mobile-btn-login,
.mobile-btn-cta {
  min-height: 40px;
  padding: 0 12px;
  border-radius: 10px;
  font-family: var(--font-sans);
  font-size: var(--text-body-sm);
  font-weight: var(--font-medium);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
  outline: none;
  transition: background-color 0.15s ease;
}

.mobile-btn-login {
  border: 1px solid var(--border-strong);
  background: var(--surface);
  color: var(--foreground);
}

.mobile-btn-login:hover {
  background: var(--button-hover-surface);
}

.mobile-btn-logout {
  min-height: 40px;
  padding: 0 12px;
  border-radius: 10px;
  border: 1px solid color-mix(in srgb, var(--danger) 28%, transparent);
  background: var(--surface);
  color: var(--danger);
  font-family: var(--font-sans);
  font-size: var(--text-body-sm);
  font-weight: var(--font-medium);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.mobile-btn-logout:hover {
  background: var(--danger-bg);
}

.mobile-btn-cta {
  border: 1px solid transparent;
  background: var(--primary-btn-bg, var(--primary));
  color: var(--primary-foreground);
}

.mobile-btn-cta:hover {
  background: var(--primary-btn-hover, var(--primary-hover));
}

/* Transitions per overlay.md */
.popover-fade-enter-active,
.mobile-panel-slide-enter-active {
  transition: opacity 150ms ease-out, transform 150ms ease-out;
}
.popover-fade-leave-active,
.mobile-panel-slide-leave-active {
  transition: opacity 100ms ease-in, transform 100ms ease-in;
}
.popover-fade-enter-from,
.mobile-panel-slide-enter-from {
  opacity: 0;
  transform: scale(0.96) translateY(-4px);
}
.popover-fade-leave-to,
.mobile-panel-slide-leave-to {
  opacity: 0;
  transform: scale(0.96);
}

.overlay-fade-enter-active {
  transition: opacity 150ms ease-out;
}
.overlay-fade-leave-active {
  transition: opacity 100ms ease-in;
}
.overlay-fade-enter-from,
.overlay-fade-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .popover-fade-enter-active,
  .popover-fade-leave-active,
  .mobile-panel-slide-enter-active,
  .mobile-panel-slide-leave-active {
    transition: opacity 120ms ease;
  }

  .popover-fade-enter-from,
  .popover-fade-leave-to,
  .mobile-panel-slide-enter-from,
  .mobile-panel-slide-leave-to {
    transform: none;
  }
}
</style>
