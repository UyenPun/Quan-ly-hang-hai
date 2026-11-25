<script setup>
import { ref, computed } from 'vue'
import { AppButton, AppInput } from '@/components/ui'
import { useI18n } from '@/composables/useI18n'

const props = defineProps({
  email: {
    type: String,
    default: ''
  },
  password: {
    type: String,
    default: ''
  },
  emailError: {
    type: String,
    default: ''
  },
  passwordError: {
    type: String,
    default: ''
  },
  formError: {
    type: String,
    default: ''
  },
  formStatus: {
    type: Object,
    default: () => ({ type: '', text: '' })
  },
  formSuccess: {
    type: String,
    default: ''
  },
  isSubmitting: {
    type: Boolean,
    default: false
  }
})

const resolvedStatus = computed(() => {
  if (props.formStatus?.text) return props.formStatus
  if (props.formSuccess) return { type: 'success', text: props.formSuccess }
  return { type: '', text: '' }
})

const emit = defineEmits([
  'update:email',
  'update:password',
  'submit',
  'google-login',
  'forgot-password',
  'request-access'
])

const { t } = useI18n()

const emailInputRef = ref(null)
const passwordInputRef = ref(null)

const focusField = (fieldName) => {
  if (fieldName === 'email') emailInputRef.value?.focus()
  if (fieldName === 'password') passwordInputRef.value?.focus()
}

defineExpose({ focusField })
</script>

<template>
  <form class="auth-form" novalidate @submit.prevent="emit('submit')">
    <AppInput
      ref="emailInputRef"
      id="login-email"
      :model-value="email"
      type="email"
      size="lg"
      label-size="md"
      autocomplete="email"
      :autofocus="true"
      :reserve-error-space="true"
      :label="t('auth.fields.emailLabel')"
      :placeholder="t('auth.fields.emailPlaceholder')"
      :error="emailError"
      @update:model-value="emit('update:email', $event)"
    />

    <AppInput
      ref="passwordInputRef"
      id="login-password"
      :model-value="password"
      type="password"
      size="lg"
      label-size="md"
      autocomplete="current-password"
      :password-toggle="true"
      :reserve-error-space="true"
      :label="t('auth.fields.passwordLabel')"
      :placeholder="t('auth.fields.passwordPlaceholder')"
      :show-password-label="t('auth.actions.showPassword')"
      :hide-password-label="t('auth.actions.hidePassword')"
      :error="passwordError"
      @update:model-value="emit('update:password', $event)"
    >
      <!-- Đặt SAU ô mật khẩu trong DOM để thứ tự Tab đi Email -> Mật khẩu -> Nút mắt -> Quên mật khẩu? -> Đăng nhập -->
      <template #after-input>
        <a
          href="#quen-mat-khau"
          class="forgot-link"
          @click.prevent="emit('forgot-password')"
        >
          {{ t('auth.actions.forgotPassword') }}
        </a>
      </template>
    </AppInput>

    <div v-if="formError" class="form-alert" role="alert">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
      <span>{{ formError }}</span>
    </div>

    <div
      v-if="resolvedStatus.text"
      :class="['form-status', `form-status--${resolvedStatus.type || 'info'}`]"
      role="status"
    >
      <svg
        v-if="resolvedStatus.type === 'success'"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <path d="m9 11 3 3L22 4" />
      </svg>
      <svg
        v-else-if="resolvedStatus.type === 'warning'"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
        <path d="M12 9v4" />
        <path d="M12 17h.01" />
      </svg>
      <svg
        v-else
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M12 16v-4" />
        <path d="M12 8h.01" />
      </svg>
      <span>{{ resolvedStatus.text }}</span>
    </div>

    <AppButton
      variant="primary"
      size="xl"
      type="submit"
      :block="true"
      :loading="isSubmitting"
    >
      {{ t('auth.actions.submit') }}
    </AppButton>

    <div class="form-divider" aria-hidden="true">
      <span class="form-divider-line"></span>
      <span class="form-divider-text">{{ t('auth.divider') }}</span>
      <span class="form-divider-line"></span>
    </div>

    <AppButton
      variant="outline"
      size="xl"
      type="button"
      :block="true"
      @click="emit('google-login')"
    >
      <svg class="google-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.55-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
        <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
        <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
        <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
      </svg>
      <span>{{ t('auth.actions.google') }}</span>
    </AppButton>

    <footer class="auth-footer">
      <div class="auth-footer-cta">
        <span>{{ t('auth.footer.noAccount') }}</span>
        <a
          href="#cap-quyen"
          class="inline-link"
          @click.prevent="emit('request-access')"
        >
          {{ t('auth.footer.contactAdmin') }}
        </a>
      </div>
    </footer>
  </form>
</template>

<style scoped>
.auth-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.forgot-link {
  position: absolute;
  top: 0;
  right: 0;
  font-size: var(--text-body-sm);
  font-weight: var(--font-regular);
  line-height: 20px;
  color: var(--foreground);
  text-decoration: none;
  cursor: pointer;
  outline: none;
}

/* Luật N9: nới vùng bấm link nhỏ lên >= 32px mà không làm phình kích thước chữ */
.forgot-link::before {
  content: "";
  position: absolute;
  top: -7px;
  bottom: -7px;
  left: -6px;
  right: -6px;
}

.forgot-link:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}

.form-alert {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid var(--error-border);
  background-color: var(--error-bg);
  color: var(--error-strong);
  font-size: var(--text-body-sm);
  line-height: 1.4;
}

.form-alert svg {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  margin-top: 2px;
}

.form-status {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 12px 14px;
  border-radius: 12px;
  font-size: var(--text-body-sm);
  line-height: 1.4;
}

.form-status svg {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  margin-top: 2px;
}

.form-status--success {
  border: 1px solid color-mix(in srgb, var(--success) 30%, transparent);
  background-color: var(--success-bg);
  color: var(--success);
}

.form-status--warning {
  border: 1px solid color-mix(in srgb, var(--warning) 30%, transparent);
  background-color: var(--warning-bg);
  color: var(--warning);
}

.form-status--info {
  border: 1px solid color-mix(in srgb, var(--primary) 26%, transparent);
  background-color: var(--primary-light);
  color: var(--primary-text, var(--primary));
}

.form-divider {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 4px 0;
}

.form-divider-line {
  height: 1px;
  flex: 1;
  background-color: var(--border-strong);
}

.form-divider-text {
  font-size: var(--text-xs);
  line-height: 1.25;
  color: var(--muted);
}

.google-icon {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
}

.auth-footer {
  margin-top: 8px;
  padding-top: 16px;
  border-top: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  font-size: var(--text-body-sm);
  line-height: 1.35;
  color: var(--muted);
}

.auth-footer-cta {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
}

.inline-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  font-weight: var(--font-medium);
  color: var(--foreground);
  text-decoration: none;
  cursor: pointer;
  outline: none;
  white-space: nowrap;
}

/* Luật N9: mở rộng vùng bấm link chân form đạt >= 32px */
.inline-link::before {
  content: "";
  position: absolute;
  inset: -8px -4px;
}

.inline-link:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}
</style>
