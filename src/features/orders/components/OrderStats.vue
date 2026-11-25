<script setup>
import { AppCard } from '@/components/ui'

defineProps({
  stats: {
    type: Array,
    default: () => []
  }
})
</script>

<template>
  <section class="stats-grid" aria-label="Thống kê tổng quan đơn hàng">
    <AppCard
      v-for="stat in stats"
      :key="stat.id"
      class="stat-card"
    >
      <div class="stat-header">
        <span class="stat-label">{{ stat.label }}</span>
        <span :class="['stat-pill', stat.trendType]">{{ stat.trend }}</span>
      </div>
      <div class="stat-value">{{ stat.value }}</div>
      <div class="stat-meta text-muted">{{ stat.meta }}</div>
    </AppCard>
  </section>
</template>

<style scoped>
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.25rem;
}

.stat-card {
  padding: 0.25rem;
}

.stat-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.75rem;
}

.stat-label {
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--muted);
}

.stat-pill {
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.125rem 0.4rem;
  border-radius: 4px;
}

.stat-pill.success {
  background-color: #ecfdf5;
  color: #065f46;
}
:global(.force-dark) .stat-pill.success,
:global([data-theme="dark"]) .stat-pill.success {
  background-color: rgba(6, 95, 70, 0.25);
  color: #34d399;
}

.stat-pill.danger {
  background-color: #fef2f2;
  color: #991b1b;
}
:global(.force-dark) .stat-pill.danger,
:global([data-theme="dark"]) .stat-pill.danger {
  background-color: rgba(153, 27, 27, 0.25);
  color: #f87171;
}

.stat-pill.info {
  background-color: #eff6ff;
  color: #1e40af;
}
:global(.force-dark) .stat-pill.info,
:global([data-theme="dark"]) .stat-pill.info {
  background-color: rgba(30, 64, 175, 0.25);
  color: #60a5fa;
}

.stat-value {
  font-size: 1.625rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--foreground);
}

.stat-meta {
  font-size: 0.75rem;
  margin-top: 0.5rem;
}
</style>

