import { ref, computed } from 'vue'
import { useI18n } from '@/composables/useI18n'
import { DEFAULT_AUTH_PORTAL, AUTH_PORTAL_TARGET_MAP } from '../constants/auth.constant'
import { authService } from '../services/auth.service'

/**
 * Composable quản lý trạng thái, kiểm tra hợp lệ và thao tác xác thực cho trang Đăng nhập.
 */
export function useAuth(handlers = {}) {
  const { t } = useI18n()

  const email = ref('')
  const password = ref('')
  const selectedPortal = ref(handlers.initialPortal || DEFAULT_AUTH_PORTAL)
  const fieldErrors = ref({
    email: '',
    password: ''
  })
  const formError = ref('')
  const formStatus = ref({
    type: '',
    text: ''
  })
  const formSuccess = computed(() => (formStatus.value.type === 'success' ? formStatus.value.text : ''))
  const isSubmitting = ref(false)

  const setPortal = (portalId) => {
    selectedPortal.value = portalId
  }

  const clearStatus = () => {
    formError.value = ''
    formStatus.value = { type: '', text: '' }
  }

  const clearFieldError = (field) => {
    if (fieldErrors.value[field]) {
      fieldErrors.value[field] = ''
    }
  }

  const validate = () => {
    const errors = { email: '', password: '' }
    const trimmedEmail = email.value.trim()

    if (!trimmedEmail) {
      errors.email = t('auth.errors.emailRequired')
    } else if (!trimmedEmail.includes('@') || !trimmedEmail.includes('.')) {
      errors.email = t('auth.errors.emailFormat')
    }

    if (!password.value) {
      errors.password = t('auth.errors.passwordRequired')
    }

    fieldErrors.value = errors
    return {
      isValid: !errors.email && !errors.password,
      firstInvalidField: errors.email ? 'email' : errors.password ? 'password' : null
    }
  }

  const submitLogin = async ({ onFocusField, onSuccess } = {}) => {
    if (isSubmitting.value) return

    clearStatus()

    const { isValid, firstInvalidField } = validate()
    if (!isValid) {
      onFocusField?.(firstInvalidField)
      return
    }

    isSubmitting.value = true
    try {
      const payload = {
        email: email.value.trim(),
        password: password.value,
        portal: selectedPortal.value
      }

      const result = handlers.onLogin
        ? await handlers.onLogin(payload)
        : await authService.authenticateWithCredentials(payload)

      const targetTab = result?.targetTab || AUTH_PORTAL_TARGET_MAP[selectedPortal.value] || 'map'
      formStatus.value = {
        type: 'success',
        text: t('auth.status.successRedirect')
      }
      onSuccess?.(targetTab, result)
    } catch {
      // Bảo mật: không tiết lộ email có tồn tại hay không; giữ email, xoá mật khẩu và đưa focus lại ô mật khẩu
      formError.value = t('auth.errors.invalidCredentials')
      password.value = ''
      onFocusField?.('password')
    } finally {
      isSubmitting.value = false
    }
  }

  const loginWithGoogle = async ({ onSuccess } = {}) => {
    if (isSubmitting.value) return

    clearStatus()

    if (handlers.onGoogleLogin) {
      await handlers.onGoogleLogin({ portal: selectedPortal.value })
      return
    }

    formStatus.value = {
      type: 'warning',
      text: t('auth.status.googlePending')
    }
    onSuccess?.(null)
  }

  const handleForgotPassword = async ({ onFocusField } = {}) => {
    clearStatus()
    const trimmedEmail = email.value.trim()

    if (handlers.onForgotPassword) {
      await handlers.onForgotPassword({ email: trimmedEmail })
      return
    }

    if (!trimmedEmail) {
      formStatus.value = {
        type: 'warning',
        text: t('auth.status.forgotPrompt')
      }
      onFocusField?.('email')
      return
    }

    await authService.requestPasswordReset({ email: trimmedEmail })
    formStatus.value = {
      type: 'success',
      text: t('auth.status.forgotSentWithEmail', { email: trimmedEmail })
    }
  }

  const handleRequestAccess = async () => {
    clearStatus()
    if (handlers.onRequestAccess) {
      await handlers.onRequestAccess({ portal: selectedPortal.value })
      return
    }
    await authService.requestAccountAccess({ portal: selectedPortal.value })
    formStatus.value = {
      type: 'info',
      text: t('auth.status.requestAccessInfo')
    }
  }

  return {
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
  }
}
