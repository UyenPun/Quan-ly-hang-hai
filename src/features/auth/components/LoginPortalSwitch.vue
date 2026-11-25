<script setup>
import { useI18n } from '@/composables/useI18n'
import { AUTH_PORTALS } from '../constants/auth.constant'

const props = defineProps({
  modelValue: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['update:modelValue'])
const { t } = useI18n()

const handleKeydown = (event, currentIndex) => {
  if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
  event.preventDefault()
  const delta = event.key === 'ArrowRight' ? 1 : -1
  const nextIndex = (currentIndex + delta + AUTH_PORTALS.length) % AUTH_PORTALS.length
  const nextPortal = AUTH_PORTALS[nextIndex]
  emit('update:modelValue', nextPortal.id)
  const sibling = event.currentTarget.parentElement?.children[nextIndex]
  sibling?.focus()
}
</script>

<template>
  <div class="portal-switch" role="radiogroup" :aria-label="t('auth.portals.groupLabel')">
    <button
      v-for="(portal, index) in AUTH_PORTALS"
      :key="portal.id"
      type="button"
      role="radio"
      class="portal-btn"
      :aria-checked="props.modelValue === portal.id"
      :tabindex="props.modelValue === portal.id ? 0 : -1"
      @click="emit('update:modelValue', portal.id)"
      @keydown="handleKeydown($event, index)"
    >
      {{ t(portal.labelKey) || portal.fallbackLabel }}
    </button>
  </div>
</template>

<style scoped>
.portal-switch {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 4px;
  padding: 4px;
  border-radius: 12px;
  background-color: var(--background);
  border: 1px solid var(--border);
  margin-top: 4px;
}

.portal-btn {
  min-height: 36px;
  padding: 6px 8px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--muted);
  font-family: var(--font-sans);
  font-size: var(--text-caption);
  font-weight: var(--font-medium);
  line-height: 1.25;
  cursor: pointer;
  outline: none;
  text-align: center;
  overflow-wrap: anywhere;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.portal-btn:hover {
  color: var(--foreground);
}

.portal-btn[aria-checked="true"] {
  background-color: var(--surface);
  color: var(--foreground);
  font-weight: var(--font-semibold);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(0, 0, 0, 0.04);
}

:global(.dark) .portal-btn[aria-checked="true"] {
  background-color: var(--secondary);
  box-shadow: 0 0 0 1px var(--border-strong);
}
</style>
