<script setup>
import { ref, computed } from 'vue'
import { useI18n } from '@/composables/useI18n'
import { useTheme } from '@/composables/useTheme'
import { useAuth } from '@/features/auth/composables/useAuth'
import { useSession } from '@/features/auth/composables/useSession'
import { AUTH_PORTAL } from '@/features/auth/constants/auth.constant'
import LoginPortalSwitch from '@/features/auth/components/LoginPortalSwitch.vue'
import LoginForm from '@/features/auth/components/LoginForm.vue'

const props = defineProps({
  redirectTab: {
    type: String,
    default: null
  },
  onLogin: {
    type: Function,
    default: undefined
  },
  onGoogleLogin: {
    type: Function,
    default: undefined
  },
  onForgotPassword: {
    type: Function,
    default: undefined
  },
  onRequestAccess: {
    type: Function,
    default: undefined
  }
})

const emit = defineEmits(['navigate', 'authenticated'])

const { currentLocale, setLocale, t } = useI18n()
const { isDark, toggleTheme, themeTooltip, isAutoTime } = useTheme()
const { isAuthenticated, defaultWorkspaceTab, setSession } = useSession()
const loginFormRef = ref(null)

const suggestedPortal = props.redirectTab === 'cargo'
  ? AUTH_PORTAL.AGENT
  : props.redirectTab === 'pilot'
    ? AUTH_PORTAL.PILOT
    : undefined

const {
  email,
  password,
  selectedPortal,
  fieldErrors,
  formError,
  formStatus,
  formSuccess,
  isSubmitting,
  setPortal,
  clearFieldError,
  submitLogin,
  loginWithGoogle,
  handleForgotPassword,
  handleRequestAccess
} = useAuth({
  initialPortal: suggestedPortal,
  onLogin: props.onLogin,
  onGoogleLogin: props.onGoogleLogin,
  onForgotPassword: props.onForgotPassword,
  onRequestAccess: props.onRequestAccess
})

const redirectBannerText = computed(() => {
  if (!props.redirectTab) return ''
  if (props.redirectTab === 'workspace') {
    return t('auth.status.workspaceNotice')
  }
  const tabLabel = t(`sidebar.menu.${props.redirectTab}`) || props.redirectTab
  return t('auth.status.redirectNotice', { tab: tabLabel })
})

const handleEmailUpdate = (value) => {
  email.value = value
  clearFieldError('email')
}

const handlePasswordUpdate = (value) => {
  password.value = value
  clearFieldError('password')
}

const handleSubmit = () => {
  submitLogin({
    onFocusField: (fieldName) => loginFormRef.value?.focusField(fieldName),
    onSuccess: (targetTab, result) => {
      const savedIdentity = setSession(result)
      emit('authenticated', {
        targetTab,
        user: savedIdentity,
        portal: savedIdentity.portal
      })
      emit('navigate', targetTab)
    }
  })
}

const handleGoogle = () => {
  loginWithGoogle({
    onSuccess: (targetTab) => {
      if (targetTab) emit('navigate', targetTab)
    }
  })
}

const onForgotClick = () => {
  handleForgotPassword({
    onFocusField: (fieldName) => loginFormRef.value?.focusField(fieldName)
  })
}
</script>

<template>
  <main class="auth-page auth-page--chart-grid">
    <div class="auth-topbar">
      <a
        href="#intro"
        class="back-link"
        @click.prevent="emit('navigate', 'intro')"
      >
        <svg class="lucide lucide-arrow-left" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="m12 19-7-7 7-7" />
          <path d="M19 12H5" />
        </svg>
        <span>{{ t('auth.backToIntro') }}</span>
      </a>

      <div class="topbar-right">
        <button
          v-if="isAuthenticated"
          type="button"
          class="workspace-return-link"
          @click="emit('navigate', defaultWorkspaceTab)"
        >
          <span>{{ t('auth.actions.backToWorkspace') }}</span>
          <span aria-hidden="true">→</span>
        </button>

        <div class="lang-switch" role="group" :aria-label="t('common.langAria')">
          <button
            type="button"
            :aria-pressed="currentLocale === 'vi'"
            @click="setLocale('vi')"
          >
            VI
          </button>
          <button
            type="button"
            :aria-pressed="currentLocale === 'en'"
            @click="setLocale('en')"
          >
            EN
          </button>
        </div>

        <button
          type="button"
          class="theme-icon-btn"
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
      </div>
    </div>

    <div class="auth-stage">
      <section class="auth-card auth-card--framed bg-surface" aria-labelledby="login-page-title">
        <header class="auth-header">
          <div class="brand-lockup">
            <img src="/images/logo.png" alt="PUN Project Logo" class="brand-logo" />
            <div class="brand-text-group">
              <span class="brand-title">PUN Project</span>
              <span class="brand-badge">VTS</span>
            </div>
          </div>

          <h1 id="login-page-title" class="auth-title">{{ t('auth.title') }}</h1>

          <div v-if="redirectBannerText" class="guard-notice-banner" role="status">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 16v-4" />
              <path d="M12 8h.01" />
            </svg>
            <span>{{ redirectBannerText }}</span>
          </div>

          <LoginPortalSwitch
            :model-value="selectedPortal"
            @update:model-value="setPortal"
          />
        </header>

        <LoginForm
          ref="loginFormRef"
          :email="email"
          :password="password"
          :email-error="fieldErrors.email"
          :password-error="fieldErrors.password"
          :form-error="formError"
          :form-status="formStatus"
          :form-success="formSuccess"
          :is-submitting="isSubmitting"
          @update:email="handleEmailUpdate"
          @update:password="handlePasswordUpdate"
          @submit="handleSubmit"
          @google-login="handleGoogle"
          @forgot-password="onForgotClick"
          @request-access="handleRequestAccess"
        />
      </section>
    </div>
  </main>
</template>

<style scoped>
.auth-page {
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  padding: 16px;
  background-color: var(--background);
  color: var(--foreground);
}

@media (min-width: 640px) {
  .auth-page {
    padding: 24px;
  }
}

.auth-page--chart-grid {
  background-color: var(--background);
  background-image:
    linear-gradient(to right, color-mix(in srgb, var(--foreground) 4%, transparent) 1px, transparent 1px),
    linear-gradient(to bottom, color-mix(in srgb, var(--foreground) 4%, transparent) 1px, transparent 1px);
  background-size: 40px 40px;
}

.auth-topbar {
  width: 100%;
  max-width: 480px;
  margin: 0 auto 16px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
  min-height: 36px;
}

.back-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 32px;
  padding: 4px 0;
  font-size: var(--text-body-sm);
  font-weight: var(--font-medium);
  color: var(--muted);
  text-decoration: none;
  cursor: pointer;
  outline: none;
  transition: color 0.15s ease;
}

.back-link:hover {
  color: var(--foreground);
}

.back-link svg {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
}

.topbar-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.lang-switch {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 38px;
  padding: 3px;
  border-radius: 10px;
  border: 1px solid var(--border);
  background-color: var(--surface);
}

.lang-switch button {
  height: 32px;
  min-width: 34px;
  padding: 0 8px;
  border: none;
  border-radius: 7px;
  background: transparent;
  color: var(--muted);
  font-family: var(--font-sans);
  font-size: 0.75rem;
  font-weight: var(--font-semibold);
  cursor: pointer;
  outline: none;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.lang-switch button:hover {
  color: var(--foreground);
}

.lang-switch button[aria-pressed="true"] {
  background-color: var(--secondary);
  color: var(--foreground);
}

.workspace-return-link {
  height: 38px;
  padding: 0 10px;
  border-radius: 10px;
  border: 1px solid var(--border);
  background-color: var(--surface);
  color: var(--foreground);
  font-family: var(--font-sans);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  display: inline-flex;
  align-items: center;
  gap: 5px;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.15s ease;
}

.workspace-return-link:hover {
  background-color: var(--button-hover-surface);
}

.theme-icon-btn {
  position: relative;
  width: 38px;
  height: 38px;
  border-radius: 10px;
  border: 1px solid var(--border);
  background-color: var(--surface);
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
  background-color: var(--button-hover-surface);
}

.theme-icon-btn:focus-visible,
.workspace-return-link:focus-visible {
  outline: 2px solid var(--border-focus);
  outline-offset: 2px;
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

.guard-notice-banner {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid color-mix(in srgb, var(--primary) 26%, transparent);
  background-color: var(--primary-light);
  color: var(--primary-text, var(--primary));
  font-size: var(--text-caption);
  line-height: 1.4;
}

.guard-notice-banner svg {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  margin-top: 1px;
}

.auth-stage {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px 0 24px;
}

.auth-card {
  width: 100%;
  max-width: 480px;
  background-color: var(--surface);
  border-radius: 16px;
  padding: 20px;
  --button-hover: var(--button-hover-surface);
}

@media (min-width: 640px) {
  .auth-card {
    padding: 32px;
  }
}

.auth-card--framed {
  border: 1px solid var(--border);
}

.auth-header {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 24px;
}

.brand-lockup {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  width: fit-content;
  max-width: 100%;
}

.brand-logo {
  width: 36px;
  height: 36px;
  object-fit: contain;
  flex-shrink: 0;
  border-radius: 8px;
}

.brand-text-group {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.brand-title {
  font-size: var(--text-body);
  font-weight: var(--font-semibold);
  color: var(--foreground);
  line-height: 1.25;
}

.brand-badge {
  display: inline-flex;
  align-items: center;
  height: 20px;
  padding: 0 7px;
  border-radius: 9999px;
  background-color: var(--neutral-bg);
  color: var(--neutral);
  font-family: var(--font-mono);
  font-size: var(--text-badge);
  font-weight: var(--font-semibold);
  letter-spacing: var(--tracking-wide);
  white-space: nowrap;
}

:global(.dark) .brand-badge {
  background-color: var(--secondary);
  color: var(--muted);
}

.auth-title {
  margin: 0;
  font-size: 1.375rem;
  font-weight: var(--font-semibold);
  line-height: 1.25;
  letter-spacing: 0;
  color: var(--foreground);
  text-wrap: balance;
}
</style>
