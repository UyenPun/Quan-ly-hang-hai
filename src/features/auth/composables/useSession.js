import { ref, computed } from 'vue'
import {
  AUTH_PORTAL,
  AUTH_PORTALS,
  AUTH_PORTAL_TARGET_MAP,
  DEFAULT_AUTH_PORTAL,
  isTabPublic
} from '../constants/auth.constant'

const SESSION_STORAGE_KEY = 'seapulse_auth_session'

function readStoredSession() {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(SESSION_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed.email !== 'string' || !parsed.email.trim()) return null
    return parsed
  } catch {
    return null
  }
}

function buildDisplayIdentity(email, portal) {
  const cleanEmail = (email || '').trim()
  const localPart = cleanEmail.split('@')[0] || 'operator'
  const formattedLocal = localPart
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')

  const portalMeta = AUTH_PORTALS.find((p) => p.id === portal)
  const fallbackName = portalMeta?.fallbackLabel || 'SeaPulse Operator'
  const displayName = formattedLocal || fallbackName
  const initials = displayName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w.charAt(0).toUpperCase())
    .join('') || 'SP'

  return {
    email: cleanEmail,
    portal: portal || DEFAULT_AUTH_PORTAL,
    displayName,
    initials
  }
}

const session = ref(readStoredSession())
const pendingRedirectTab = ref(null)

export function useSession() {
  const isAuthenticated = computed(() => Boolean(session.value?.email))

  const activePortalMeta = computed(() => {
    const portalId = session.value?.portal || DEFAULT_AUTH_PORTAL
    return AUTH_PORTALS.find((p) => p.id === portalId) || AUTH_PORTALS[0]
  })

  const defaultWorkspaceTab = computed(() => {
    const portalId = session.value?.portal || DEFAULT_AUTH_PORTAL
    return AUTH_PORTAL_TARGET_MAP[portalId] || 'map'
  })

  const setSession = (payload = {}) => {
    const email = payload?.user?.email || payload?.email || ''
    const portal = payload?.user?.portal || payload?.portal || AUTH_PORTAL.VTS
    const identity = {
      ...buildDisplayIdentity(email, portal),
      loggedInAt: new Date().toISOString()
    }
    session.value = identity
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(identity))
      } catch {
        // Ignore storage quota errors in restricted mode
      }
    }
    return identity
  }

  const clearSession = () => {
    session.value = null
    pendingRedirectTab.value = null
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.removeItem(SESSION_STORAGE_KEY)
      } catch {
        // Ignore storage errors
      }
    }
  }

  const setPendingRedirectTab = (tabId) => {
    if (!tabId || isTabPublic(tabId)) {
      pendingRedirectTab.value = null
      return
    }
    pendingRedirectTab.value = tabId
  }

  const resolvePostLoginTab = (authResult) => {
    const portal = authResult?.user?.portal || authResult?.portal || session.value?.portal || DEFAULT_AUTH_PORTAL
    const portalDefault = AUTH_PORTAL_TARGET_MAP[portal] || authResult?.targetTab || 'map'
    const requested = pendingRedirectTab.value
    pendingRedirectTab.value = null

    if (!requested || requested === 'workspace') {
      return portalDefault
    }

    // Nếu người dùng đi tắt qua 'map' nhưng lại chủ động đăng nhập cổng Hoa tiêu hoặc Đại lý -> vào đúng trạm cổng đó
    if (requested === 'map' && (portal === AUTH_PORTAL.PILOT || portal === AUTH_PORTAL.AGENT)) {
      return portalDefault
    }

    return requested
  }

  return {
    session,
    isAuthenticated,
    activePortalMeta,
    defaultWorkspaceTab,
    pendingRedirectTab,
    setSession,
    clearSession,
    setPendingRedirectTab,
    resolvePostLoginTab
  }
}
