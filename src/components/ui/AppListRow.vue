<script setup>
defineProps({
  title: {
    type: String,
    required: true
  },
  subtitle: {
    type: String,
    default: ''
  },
  meta: {
    type: String,
    default: ''
  },
  active: {
    type: Boolean,
    default: false
  },
  clickable: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['click'])
</script>

<template>
  <div
    :class="['app-list-row', { 'is-active': active, 'is-clickable': clickable }]"
    @click="clickable && emit('click')"
  >
    <div v-if="$slots.leading" class="row-leading">
      <slot name="leading" />
    </div>

    <div class="row-content">
      <div class="row-title">{{ title }}</div>
      <div v-if="subtitle || $slots.subtitle" class="row-subtitle">
        <slot name="subtitle">{{ subtitle }}</slot>
      </div>
    </div>

    <div v-if="meta || $slots.meta" class="row-meta">
      <slot name="meta">{{ meta }}</slot>
    </div>

    <div v-if="$slots.trailing" class="row-trailing">
      <slot name="trailing" />
    </div>
  </div>
</template>

<style scoped>
.app-list-row {
  display: flex;
  align-items: center;
  gap: 0.875rem;
  padding: 0.75rem 1rem;
  border-radius: var(--radius);
  background: var(--surface);
  border: 1px solid var(--border);
  transition: all 0.15s ease;
}

.app-list-row.is-clickable {
  cursor: pointer;
}

.app-list-row.is-clickable:hover {
  background: var(--surface-hover);
  border-color: var(--border-strong);
}

.app-list-row.is-active {
  background: var(--primary-light);
  border-color: var(--border-focus);
}

.row-leading {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.row-content {
  flex: 1;
  min-width: 0;
}

.row-title {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--foreground);
  line-height: 1.3;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.row-subtitle {
  font-size: 0.75rem;
  color: var(--muted);
  line-height: 1.4;
  margin-top: 0.15rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.row-meta {
  flex-shrink: 0;
  font-size: 0.75rem;
  color: var(--muted);
  font-variant-numeric: tabular-nums;
}

.row-trailing {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
</style>

