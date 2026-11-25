<script setup>
import { ref, computed, onMounted } from 'vue'

const props = defineProps({
  modelValue: {
    type: [String, Number],
    default: ''
  },
  label: {
    type: String,
    default: ''
  },
  placeholder: {
    type: String,
    default: ''
  },
  type: {
    type: String,
    default: 'text'
  },
  error: {
    type: String,
    default: ''
  },
  hint: {
    type: String,
    default: ''
  },
  disabled: {
    type: Boolean,
    default: false
  },
  size: {
    type: String,
    default: 'md',
    validator: (v) => ['md', 'lg'].includes(v)
  },
  labelSize: {
    type: String,
    default: 'sm',
    validator: (v) => ['sm', 'md'].includes(v)
  },
  passwordToggle: {
    type: Boolean,
    default: false
  },
  reserveErrorSpace: {
    type: Boolean,
    default: false
  },
  autocomplete: {
    type: String,
    default: undefined
  },
  autofocus: {
    type: Boolean,
    default: false
  },
  showPasswordLabel: {
    type: String,
    default: 'Hiện mật khẩu'
  },
  hidePasswordLabel: {
    type: String,
    default: 'Ẩn mật khẩu'
  },
  id: {
    type: String,
    default: () => `input-${Math.random().toString(36).substring(2, 9)}`
  }
})

defineEmits(['update:modelValue'])

const inputRef = ref(null)
const isPasswordVisible = ref(false)

const resolvedType = computed(() => {
  if (props.passwordToggle && props.type === 'password') {
    return isPasswordVisible.value ? 'text' : 'password'
  }
  return props.type
})

const togglePasswordVisibility = () => {
  isPasswordVisible.value = !isPasswordVisible.value
}

const focus = () => {
  inputRef.value?.focus()
}

onMounted(() => {
  if (props.autofocus) {
    inputRef.value?.focus()
  }
})

defineExpose({ focus })
</script>

<template>
  <div :class="['app-input-group', `input-size-${size}`, { 'has-error': error, 'is-disabled': disabled }]">
    <label v-if="label" :for="id" :class="['input-label', `label-size-${labelSize}`]">
      {{ label }}
    </label>

    <div class="input-wrapper">
      <input
        ref="inputRef"
        :id="id"
        :type="resolvedType"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :autocomplete="autocomplete"
        :aria-invalid="error ? 'true' : undefined"
        :class="['input-control', { 'has-toggle': passwordToggle && type === 'password' }]"
        @input="$emit('update:modelValue', $event.target.value)"
      />
      <button
        v-if="passwordToggle && type === 'password'"
        type="button"
        class="password-toggle-btn"
        :aria-label="isPasswordVisible ? hidePasswordLabel : showPasswordLabel"
        :aria-pressed="isPasswordVisible"
        @click="togglePasswordVisibility"
      >
        <svg v-if="isPasswordVisible" class="lucide lucide-eye-off" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" />
          <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
          <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
          <path d="m2 2 20 20" />
        </svg>
        <svg v-else class="lucide lucide-eye" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      </button>
    </div>

    <slot name="after-input" />

    <p v-if="error" class="input-error-msg" role="alert">{{ error }}</p>
    <p v-else-if="hint" class="input-hint">{{ hint }}</p>
    <p v-else-if="reserveErrorSpace" class="input-error-msg" aria-hidden="true"></p>
  </div>
</template>

<style scoped>
.app-input-group {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.input-label {
  width: fit-content;
  cursor: pointer;
  font-weight: 500;
  line-height: 20px;
  color: var(--foreground);
}

.label-size-sm {
  font-size: 0.8125rem;
}

.label-size-md {
  font-size: var(--text-body-sm, 0.875rem);
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.input-control {
  width: 100%;
  height: 40px;
  padding: 0.5rem 0.75rem;
  font-family: var(--font-sans);
  font-size: 1rem;
  border-radius: var(--radius-md, 10px);
  border: 1px solid var(--border-strong);
  background-color: var(--surface);
  color: var(--foreground);
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
  outline: none;
}

@media (min-width: 768px) {
  .input-control {
    font-size: var(--text-body-sm, 0.875rem);
  }
}

.input-size-lg .input-control {
  height: 48px;
  padding: 0 1rem;
  border-radius: 12px;
}

.input-control.has-toggle {
  padding-right: 44px;
}

:global(.dark) .input-control {
  background-color: rgba(255, 255, 255, 0.04);
}

.input-control::placeholder {
  color: var(--muted);
  opacity: 1;
}

.input-control:focus {
  border-color: var(--border-focus, var(--primary));
  box-shadow: 0 0 0 2px var(--ring-focus, rgba(37, 99, 235, 0.15));
}

.password-toggle-btn {
  position: absolute;
  top: 0;
  bottom: 0;
  right: 4px;
  margin: auto 0;
  width: 40px;
  height: 40px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--muted);
  cursor: pointer;
  outline: none;
  transition: color 0.15s ease;
}

.password-toggle-btn:hover {
  color: var(--foreground);
}

.password-toggle-btn svg {
  width: 16px;
  height: 16px;
}

.app-input-group.has-error .input-control {
  border-color: var(--error);
}

.app-input-group.has-error .input-control:focus {
  border-color: var(--error);
  box-shadow: 0 0 0 2px var(--error-ring);
}

.input-error-msg {
  min-height: 16px;
  font-size: 0.75rem;
  line-height: 16px;
  color: var(--error-text);
}

.input-hint {
  min-height: 16px;
  font-size: 0.75rem;
  line-height: 16px;
  color: var(--muted);
}

.is-disabled .input-control {
  opacity: 0.6;
  background-color: var(--background);
  cursor: not-allowed;
}
</style>

