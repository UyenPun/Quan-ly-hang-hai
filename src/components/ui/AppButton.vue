<script setup>
const props = defineProps({
  variant: {
    type: String,
    default: 'outline',
    validator: (v) => ['outline', 'primary', 'secondary', 'ghost', 'danger'].includes(v)
  },
  size: {
    type: String,
    default: 'md',
    validator: (v) => ['sm', 'md', 'lg', 'xl'].includes(v)
  },
  block: {
    type: Boolean,
    default: false
  },
  loading: {
    type: Boolean,
    default: false
  },
  disabled: {
    type: Boolean,
    default: false
  },
  type: {
    type: String,
    default: 'button'
  }
})

const emit = defineEmits(['click'])

const handleClick = (event) => {
  if (props.disabled || props.loading) {
    event.preventDefault()
    return
  }
  emit('click', event)
}
</script>

<template>
  <button
    :type="type"
    :class="['app-btn', `btn-${variant}`, `btn-${size}`, { 'is-loading': loading, 'is-block': block }]"
    :disabled="disabled"
    :aria-disabled="(disabled || loading) || undefined"
    :aria-busy="loading || undefined"
    @click="handleClick"
  >
    <span v-if="loading" class="spinner" aria-hidden="true"></span>
    <span :class="['btn-content', { 'is-hidden': loading }]">
      <slot />
    </span>
  </button>
</template>

<style scoped>
/* Chuẩn nút evondevKit theo button.md:
   - 4 variant chính: outline (mặc định), primary, secondary, ghost + danger
   - rounded-xl (10-12px)
   - min-h-10 (40px)
   - Không shadow, không hover nhấc lên (translateY), chỉ transition-colors
*/
.app-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-family: var(--font-sans);
  font-weight: 500;
  border-radius: var(--radius-md, 10px);
  transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
  user-select: none;
  line-height: 1.25;
  outline: none;
  border: 1px solid transparent;
  cursor: pointer;
  max-width: 100%;
  text-align: center;
  overflow-wrap: anywhere;
}

.app-btn.is-block {
  width: 100%;
}

.btn-content {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.btn-content.is-hidden {
  visibility: hidden;
}

/* Sizes */
.btn-sm {
  padding: 0.35rem 0.75rem;
  font-size: 0.75rem; /* 12px */
  min-height: 32px;
  height: 32px;
}

.btn-md {
  padding: 0.5rem 1rem;
  font-size: 0.875rem; /* 14px chuẩn */
  min-height: 40px;
  height: 40px;
}

.btn-lg {
  padding: 0.625rem 1.25rem;
  font-size: 0.875rem;
  min-height: 44px;
  height: 44px;
}

.btn-xl {
  padding: 0.625rem 1rem;
  font-size: 0.875rem;
  min-height: 48px;
  border-radius: 12px;
}

/* 1. MẶC ĐỊNH (OUTLINE): Viền mảnh Slate-300, nền surface, hover CHỈ đổi nền, viền giữ nguyên */
.btn-outline {
  background-color: var(--surface);
  color: var(--foreground);
  border-color: var(--border-strong);
}
.btn-outline:hover:not(:disabled) {
  background-color: var(--button-hover, #f1f1f3);
  border-color: var(--border-strong);
}

/* 2. CHÍNH (PRIMARY): Dành riêng cho hành động then chốt duy nhất */
.btn-primary {
  background-color: var(--primary-btn-bg, var(--primary));
  color: var(--primary-foreground, #ffffff);
  border-color: transparent;
}
.btn-primary:hover:not(:disabled) {
  background-color: var(--primary-btn-hover, var(--primary-hover));
  border-color: transparent;
}

/* 3. THỨ CẤP (SECONDARY): Nền xám nhạt, không viền */
.btn-secondary {
  background-color: var(--secondary, #e7e8ec);
  color: var(--foreground);
  border-color: transparent;
}
.btn-secondary:hover:not(:disabled) {
  background-color: var(--secondary-hover, #dbdce2);
}

/* 4. TRONG SUỐT (GHOST): Nền trong suốt, hover phủ lớp mờ */
.btn-ghost {
  background-color: transparent;
  color: var(--muted);
  border-color: transparent;
}
.btn-ghost:hover:not(:disabled) {
  background-color: color-mix(in srgb, var(--foreground) 5%, transparent);
  color: var(--foreground);
}

/* 5. NGUY HIỂM (DANGER): Nền mờ 10% + chữ đỏ theo chuẩn I4/button.md, không đỏ đặc */
.btn-danger {
  background-color: rgba(244, 63, 94, 0.1);
  color: #be123c;
  border-color: transparent;
}
.btn-danger:hover:not(:disabled) {
  background-color: rgba(244, 63, 94, 0.18);
}
:global(.dark) .btn-danger {
  color: #fb7185;
}

/* Disabled & Loading */
.app-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.app-btn.is-loading {
  cursor: progress;
}

/* Loading spinner đặt giữa nút để không làm xê dịch bề rộng */
.spinner {
  position: absolute;
  inset: 0;
  margin: auto;
  width: 16px;
  height: 16px;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
  flex-shrink: 0;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>

