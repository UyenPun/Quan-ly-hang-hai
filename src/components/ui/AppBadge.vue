<script setup>
defineProps({
  variant: {
    type: String,
    default: 'neutral',
    validator: (v) => ['neutral', 'success', 'warning', 'danger', 'info'].includes(v)
  },
  dot: {
    type: Boolean,
    default: false
  }
})
</script>

<template>
  <span :class="['app-badge', `badge-${variant}`]">
    <span v-if="dot" class="badge-dot" aria-hidden="true"></span>
    <slot />
  </span>
</template>

<style scoped>
.app-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.2rem 0.55rem;
  font-size: 0.75rem;
  font-weight: 500;
  border-radius: 9999px;
  line-height: 1;
  border: 1px solid transparent;
}

.badge-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: currentColor;
}

/* Neutral */
.badge-neutral {
  background-color: var(--neutral-bg, var(--background));
  color: var(--neutral, var(--foreground));
  border-color: var(--border);
}

/* Success */
.badge-success {
  background-color: var(--success-bg);
  color: var(--success);
  border-color: color-mix(in srgb, var(--success) 25%, transparent);
}

/* Warning */
.badge-warning {
  background-color: var(--warning-bg);
  color: var(--warning);
  border-color: color-mix(in srgb, var(--warning) 25%, transparent);
}

/* Danger */
.badge-danger {
  background-color: var(--danger-bg);
  color: var(--danger);
  border-color: color-mix(in srgb, var(--danger) 25%, transparent);
}

/* Info */
.badge-info {
  background-color: var(--primary-light);
  color: var(--primary);
  border-color: color-mix(in srgb, var(--primary) 25%, transparent);
}
</style>

