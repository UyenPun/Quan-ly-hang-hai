<script setup>
defineProps({
  icon: {
    type: String,
    default: '⚓'
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    default: ''
  },
  actionText: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['action'])
</script>

<template>
  <div class="app-empty-state">
    <div class="empty-icon-box">
      <slot name="icon">
        <span class="empty-icon">{{ icon }}</span>
      </slot>
    </div>

    <h3 class="empty-title">{{ title }}</h3>

    <p v-if="description" class="empty-desc">{{ description }}</p>

    <div v-if="actionText || $slots.action" class="empty-action">
      <slot name="action">
        <button type="button" class="empty-btn" @click="emit('action')">
          {{ actionText }}
        </button>
      </slot>
    </div>
  </div>
</template>

<style scoped>
.app-empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 3rem 1.5rem;
  background: var(--surface);
  border-radius: var(--radius);
  border: 1px dashed var(--border-strong);
}

.empty-icon-box {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
}

.empty-icon {
  font-size: 1.5rem;
  line-height: 1;
}

.empty-title {
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--foreground);
  margin-bottom: 0.35rem;
}

.empty-desc {
  font-size: 0.8125rem;
  color: var(--muted);
  max-width: 360px;
  line-height: 1.5;
  margin: 0 0 1.25rem;
}

.empty-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  height: 36px;
  min-height: 36px;
  padding: 0 1rem;
  border-radius: var(--radius-md, 10px);
  background: var(--primary);
  color: #ffffff;
  font-size: 0.8125rem;
  font-weight: 500;
  border: 1px solid var(--primary);
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease;
}

.empty-btn:hover {
  background: var(--primary-hover);
  border-color: var(--primary-hover);
}
</style>

