<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import AppLayout from '@/components/common/AppLayout.vue'
import MaritimeDashboardView from '@/features/maritime-dashboard/MaritimeDashboardView.vue'
import OrderManagementView from '@/views/OrderManagementView.vue'
import LandingIntroView from '@/features/landing-intro/LandingIntroView.vue'
import DesignSystemView from '@/features/design-system/DesignSystemView.vue'
import Port3dTwinView from '@/views/Port3dTwinView.vue'
import LoginView from '@/views/LoginView.vue'
import { useTheme } from '@/composables/useTheme'
import { useI18n } from '@/composables/useI18n'
import { useSession } from '@/features/auth/composables/useSession'
import {
  AUTH_PORTAL,
  getTabPath,
  isTabPublic,
  resolveTabFromLocation
} from '@/features/auth/constants/auth.constant'

const { initTheme } = useTheme()
const { initLocale } = useI18n()
const {
  session,
  isAuthenticated,
  defaultWorkspaceTab,
  pendingRedirectTab,
  setPendingRedirectTab,
  clearSession
} = useSession()

const currentTab = ref('intro')

const buildUrlForTab = (tabId, redirectTarget = null) => {
  const basePath = getTabPath(tabId)
  if (tabId === 'login' && redirectTarget) {
    return `${basePath}?redirect=${encodeURIComponent(redirectTarget)}`
  }
  return basePath
}

const syncBrowserUrl = (tabId, { replace = false, redirectTarget = null } = {}) => {
  if (typeof window === 'undefined') return
  const nextUrl = buildUrlForTab(tabId, redirectTarget)
  const currentUrl = `${window.location.pathname}${window.location.search}`
  if (currentUrl !== nextUrl) {
    if (replace) {
      window.history.replaceState({ tabId }, '', nextUrl)
    } else {
      window.history.pushState({ tabId }, '', nextUrl)
    }
  }
}

const applyLocationRoute = ({ replace = true } = {}) => {
  if (typeof window === 'undefined') return
  const params = new URLSearchParams(window.location.search)
  const redirectParam = params.get('redirect')
  const requestedTab = resolveTabFromLocation(window.location.pathname, window.location.hash)

  if (!isAuthenticated.value && !isTabPublic(requestedTab)) {
    setPendingRedirectTab(requestedTab)
    currentTab.value = 'login'
    syncBrowserUrl('login', { replace, redirectTarget: requestedTab })
    return
  }

  if (requestedTab === 'login' && redirectParam) {
    setPendingRedirectTab(redirectParam)
  } else if (requestedTab !== 'login') {
    setPendingRedirectTab(null)
  }

  currentTab.value = requestedTab
}

const handlePopState = () => {
  applyLocationRoute({ replace: true })
}

onMounted(() => {
  initTheme()
  initLocale()
  applyLocationRoute({ replace: true })
  window.addEventListener('popstate', handlePopState)
})

onUnmounted(() => {
  window.removeEventListener('popstate', handlePopState)
})

const handleMenuChange = (rawTarget) => {
  const tabId = typeof rawTarget === 'string' ? rawTarget : 'workspace'

  if (tabId === 'logout') {
    clearSession()
    currentTab.value = 'login'
    syncBrowserUrl('login')
    return
  }

  if (tabId === 'workspace') {
    if (isAuthenticated.value) {
      const dest = defaultWorkspaceTab.value
      currentTab.value = dest
      syncBrowserUrl(dest)
    } else {
      setPendingRedirectTab('workspace')
      currentTab.value = 'login'
      syncBrowserUrl('login', { redirectTarget: 'workspace' })
    }
    return
  }

  if (!isTabPublic(tabId) && !isAuthenticated.value) {
    setPendingRedirectTab(tabId)
    currentTab.value = 'login'
    syncBrowserUrl('login', { redirectTarget: tabId })
    return
  }

  if (tabId !== 'login') {
    setPendingRedirectTab(null)
  }
  currentTab.value = tabId
  syncBrowserUrl(tabId)
}

const handleAuthenticated = (payload) => {
  const dest = payload?.targetTab || defaultWorkspaceTab.value || 'map'
  currentTab.value = dest
  syncBrowserUrl(dest)
}

const activePortalMode = computed(() => {
  if (currentTab.value === 'pilot') return AUTH_PORTAL.PILOT
  if (session.value?.portal === AUTH_PORTAL.PILOT && currentTab.value === 'map') return AUTH_PORTAL.VTS
  return AUTH_PORTAL.VTS
})
</script>

<template>
  <!-- TRANG ĐĂNG NHẬP HỆ THỐNG SEAPULSE (Phương án C: Hải đồ nền + Chọn trạm) -->
  <LoginView
    v-if="currentTab === 'login'"
    :redirect-tab="pendingRedirectTab"
    @authenticated="handleAuthenticated"
    @navigate="handleMenuChange"
  />

  <!-- TRANG GIỚI THIỆU HỆ THỐNG SEAPULSE (Công khai tại /) -->
  <LandingIntroView
    v-else-if="currentTab === 'intro'"
    @open-dashboard="handleMenuChange"
  />

  <!-- HỆ THỐNG ĐIỀU HÀNH & BẢNG ĐIỀU KHIỂN VTS (Layout Hải đồ Phương án B) -->
  <AppLayout
    v-else
    :active-menu="currentTab"
    @menu-change="handleMenuChange"
  >
    <!-- Hải đồ AIS Live (Đài VTS hoặc Trạm Dẫn Tàu Hoa Tiêu) -->
    <MaritimeDashboardView
      v-if="currentTab === 'map' || currentTab === 'pilot'"
      :portal-mode="activePortalMode"
      @switch-mode="handleMenuChange"
    />

    <!-- Mô hình 3D Cảng & Tàu (3D Digital Twin View) -->
    <Port3dTwinView v-else-if="currentTab === 'twin3d'" />

    <!-- Design System View (D9 Showcase - Công khai) -->
    <div v-else-if="currentTab === 'design-system'">
      <DesignSystemView />
    </div>

    <!-- Quản lý hàng hóa / vận đơn (Order Management View - Cổng Đại lý) -->
    <div v-else-if="currentTab === 'cargo'" class="content-container">
      <OrderManagementView />
    </div>

    <!-- Màn hình dự phòng các tính năng khác -->
    <div v-else class="content-container">
      <div class="placeholder-box">
        <h3>Tính năng đang kết nối dữ liệu</h3>
        <p>Phân hệ {{ currentTab }} đang được đồng bộ hoá với đài chỉ huy VTS.</p>
        <button type="button" class="btn-back" @click="handleMenuChange('map')">
          ← Quay lại Hải đồ AIS Live
        </button>
      </div>
    </div>
  </AppLayout>
</template>

<style scoped>
.content-container {
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 2rem 1.5rem;
}

.placeholder-box {
  padding: 3rem;
  border-radius: 16px;
  background: var(--surface);
  border: 1px solid var(--border-strong);
  text-align: center;
}

.placeholder-box h3 {
  font-size: var(--text-h3);
  font-weight: var(--font-bold);
  color: var(--foreground);
  margin-bottom: 0.5rem;
}

.placeholder-box p {
  color: var(--muted);
  font-size: var(--text-body-sm);
  margin-bottom: 1.5rem;
}

.btn-back {
  padding: 0.5rem 1.25rem;
  border-radius: 8px;
  background: var(--primary);
  color: var(--primary-foreground);
  border: none;
  font-size: var(--text-body-sm);
  font-weight: var(--font-semibold);
  cursor: pointer;
}
</style>
