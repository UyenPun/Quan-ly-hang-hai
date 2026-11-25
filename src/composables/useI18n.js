import { ref, computed } from 'vue'
import messages from '@/locales/index.js'

const LOCALE_STORAGE_KEY = 'evonkit_lang_preference'

// Singleton reactive state chia sẻ toàn app
const currentLocale = ref('vi')

/**
 * Lấy giá trị chuỗi dịch theo đường dẫn dạng dot-notation (vd: 'hero.titleLine1')
 */
function getNestedValue(obj, path) {
  if (!obj || !path) return undefined
  return path.split('.').reduce((acc, part) => {
    return acc && acc[part] !== undefined ? acc[part] : undefined
  }, obj)
}

/**
 * Hàm dịch chuỗi t('key.path', { param: 'value' })
 */
export function translate(path, params = {}) {
  const activeDict = messages[currentLocale.value] || messages.vi
  let result = getNestedValue(activeDict, path)

  // Fallback về tiếng Việt nếu key chưa được dịch sang ngôn ngữ hiện tại
  if (result === undefined && currentLocale.value !== 'vi') {
    result = getNestedValue(messages.vi, path)
  }

  // Fallback về chính path nếu không tìm thấy key
  if (result === undefined) {
    return path
  }

  if (typeof result !== 'string') {
    return result
  }

  // Thay thế tham số {param}
  if (params && Object.keys(params).length > 0) {
    return result.replace(/\{(\w+)\}/g, (match, key) => {
      return params[key] !== undefined ? params[key] : match
    })
  }

  return result
}

export function useI18n() {
  const setLocale = (lang) => {
    const validLang = messages[lang] ? lang : 'vi'
    currentLocale.value = validLang

    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(LOCALE_STORAGE_KEY, validLang)
        document.documentElement.lang = validLang
        document.documentElement.setAttribute('data-lang', validLang)
      } catch (e) {
        console.warn('Cannot write locale to localStorage', e)
      }
    }
  }

  const toggleLocale = () => {
    setLocale(currentLocale.value === 'vi' ? 'en' : 'vi')
  }

  const initLocale = () => {
    if (typeof window === 'undefined') return
    try {
      const saved = localStorage.getItem(LOCALE_STORAGE_KEY)
      if (saved && messages[saved]) {
        setLocale(saved)
      } else {
        // Mặc định Tiếng Việt theo nhận diện ban đầu của SeaPulse
        setLocale('vi')
      }
    } catch (e) {
      setLocale('vi')
    }
  }

  const t = (path, params) => translate(path, params)

  return {
    currentLocale,
    locale: currentLocale,
    isVietnamese: computed(() => currentLocale.value === 'vi'),
    isEnglish: computed(() => currentLocale.value === 'en'),
    setLocale,
    toggleLocale,
    initLocale,
    t
  }
}

export default useI18n

