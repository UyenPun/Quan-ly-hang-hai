import { ref, computed } from 'vue'

const THEME_STORAGE_KEY = 'evonkit_theme_preference'
const THEME_MODE_KEY = 'evonkit_theme_mode' // 'auto' | 'manual'

const isDarkMode = ref(false)
const themeMode = ref('auto') // 'auto' (thời gian thực) hoặc 'manual' (thủ công)
const currentRealtimeState = ref('light')
let timeInterval = null

/**
 * Xác định giao diện theo thời gian thực địa phương:
 * - Ban ngày: 06:00 đến 17:59 (6h sáng đến 18h tối) -> 'light' (Sáng)
 * - Ban đêm / tối: 18:00 đến 05:59 (18h tối đến 6h sáng) -> 'dark' (Tối)
 */
export function getRealtimeTheme() {
  const hour = new Date().getHours()
  return (hour >= 6 && hour < 18) ? 'light' : 'dark'
}

export function useTheme() {
  const applyTheme = (dark) => {
    isDarkMode.value = dark
    if (typeof document !== 'undefined') {
      const html = document.documentElement
      if (dark) {
        html.classList.add('dark', 'force-dark')
        html.setAttribute('data-theme', 'dark')
      } else {
        html.classList.remove('dark', 'force-dark')
        html.setAttribute('data-theme', 'light')
      }
    }
  }

  // Đồng bộ với đồng hồ thời gian thực
  const syncWithRealtime = () => {
    const real = getRealtimeTheme()
    currentRealtimeState.value = real
    if (themeMode.value === 'auto') {
      applyTheme(real === 'dark')
    }
  }

  // Đổi giao diện khi người dùng bấm nút:
  // Nếu đang ở Auto -> chuyển sang Manual đảo chiều
  // Nếu đang ở Manual -> cho phép toggle hoặc quay vòng khôi phục Auto
  const toggleTheme = () => {
    if (themeMode.value === 'auto') {
      themeMode.value = 'manual'
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(THEME_MODE_KEY, 'manual')
      }
      const targetDark = !isDarkMode.value
      applyTheme(targetDark)
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(THEME_STORAGE_KEY, targetDark ? 'dark' : 'light')
      }
    } else {
      const currentDark = isDarkMode.value
      const realtimeDark = getRealtimeTheme() === 'dark'

      // Nếu lần bấm tiếp theo đưa về đúng trạng thái của thời gian thực -> khôi phục chế độ Auto
      if (currentDark !== realtimeDark) {
        themeMode.value = 'auto'
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(THEME_MODE_KEY, 'auto')
        }
        applyTheme(realtimeDark)
      } else {
        const targetDark = !currentDark
        applyTheme(targetDark)
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(THEME_STORAGE_KEY, targetDark ? 'dark' : 'light')
        }
      }
    }
  }

  // Khôi phục về chế độ tự động thời gian thực
  const resetToAuto = () => {
    themeMode.value = 'auto'
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(THEME_MODE_KEY, 'auto')
    }
    syncWithRealtime()
  }

  const initTheme = () => {
    if (typeof window === 'undefined') return

    const urlTheme = new URLSearchParams(window.location.search).get('theme')
    if (urlTheme === 'light' || urlTheme === 'dark') {
      themeMode.value = 'manual'
      applyTheme(urlTheme === 'dark')
      return
    }

    const savedMode = localStorage.getItem(THEME_MODE_KEY) || 'auto'
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY)

    themeMode.value = savedMode

    if (savedMode === 'manual' && savedTheme) {
      applyTheme(savedTheme === 'dark')
    } else {
      themeMode.value = 'auto'
      syncWithRealtime()
    }

    // Đăng ký bộ timer kiểm tra thời gian thực mỗi 30 giây
    if (!timeInterval) {
      timeInterval = setInterval(syncWithRealtime, 30000)
    }
  }

  // Tooltip thông minh hiển thị giờ thực tế và trạng thái ban ngày / ban đêm
  const themeTooltip = computed(() => {
    const now = new Date()
    const hour = now.getHours()
    const minute = String(now.getMinutes()).padStart(2, '0')
    const timeStr = `${hour}:${minute}`
    const isDay = hour >= 6 && hour < 18

    if (themeMode.value === 'auto') {
      return isDay
        ? `Thời gian thực: ${timeStr} (Ban ngày - Giao diện Sáng). Bấm để chuyển Tối`
        : `Thời gian thực: ${timeStr} (Ban đêm - Giao diện Tối). Bấm để chuyển Sáng`
    } else {
      return isDarkMode.value
        ? `Đang bật Tối thủ công (${timeStr}). Bấm để đổi Sáng / Tự động`
        : `Đang bật Sáng thủ công (${timeStr}). Bấm để đổi Tối / Tự động`
    }
  })

  return {
    isDarkMode,
    isDark: isDarkMode,
    themeMode,
    isAutoTime: computed(() => themeMode.value === 'auto'),
    themeTooltip,
    toggleTheme,
    resetToAuto,
    initTheme,
    getRealtimeTheme
  }
}
