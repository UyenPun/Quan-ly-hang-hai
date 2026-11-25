<!-- src/features/port-3d-twin/components/Port3dInspectorCard.vue -->
<script setup>
import { AppCard, AppBadge, AppButton, AppListRow } from '@/components/ui'
import { useI18n } from '@/composables/useI18n'

defineProps({
  selectedItem: { type: Object, default: null },
  inspectables: { type: Array, default: () => [] },
  selectedId: { type: String, default: null },
  craneState: { type: Object, required: true }
})

const emit = defineEmits(['focus-entity', 'select-entity', 'clear-selection'])
const { currentLocale, t } = useI18n()

const isEn = () => currentLocale.value === 'en'
</script>

<template>
  <AppCard
    :title="selectedItem ? selectedItem.title : t('port3d.inspector.catalogTitle')"
    :subtitle="
      selectedItem
        ? (isEn() ? selectedItem.categoryEn : selectedItem.categoryVi)
        : t('port3d.inspector.catalogSubtitle')
    "
  >
    <template #header>
      <AppBadge v-if="selectedItem" :variant="selectedItem.badgeVariant">
        {{ selectedItem.badge }}
      </AppBadge>
      <AppBadge v-else variant="info">
        {{ inspectables.length }} {{ t('port3d.inspector.objectsCount') }}
      </AppBadge>
    </template>

    <!-- Detailed View of Selected 3D Entity -->
    <div v-if="selectedItem" class="selected-detail">
      <p class="detail-summary">
        {{ isEn() ? selectedItem.summaryEn : selectedItem.summaryVi }}
      </p>

      <div class="specs-list">
        <div v-for="spec in selectedItem.specs" :key="spec.labelEn" class="spec-row">
          <span class="spec-key">{{ isEn() ? spec.labelEn : spec.labelVi }}</span>
          <span class="spec-val">{{ spec.value }}</span>
        </div>
      </div>

      <!-- Live coupled coordinates when inspecting crane / container / AGV -->
      <div
        v-if="['crane', 'container', 'agv'].includes(selectedItem.id)"
        class="live-kinematics-box"
      >
        <div class="kin-row">
          <span>Trolley Z</span>
          <span class="kin-val">{{ craneState.trolleyZ.toFixed(2) }} m</span>
        </div>
        <div class="kin-row">
          <span>Spreader Y</span>
          <span class="kin-val">{{ craneState.spreaderY.toFixed(2) }} m</span>
        </div>
        <div class="kin-row">
          <span>AGV-07 X</span>
          <span class="kin-val">{{ craneState.agvX.toFixed(2) }} m</span>
        </div>
        <div class="kin-row">
          <span>Container Owner</span>
          <span class="kin-val owner-tag">{{ craneState.containerOwner.toUpperCase() }}</span>
        </div>
      </div>

      <div class="detail-actions">
        <AppButton variant="primary" size="sm" @click="emit('focus-entity', selectedItem.id)">
          🎯 {{ t('port3d.actions.focusCamera') }}
        </AppButton>
        <AppButton variant="ghost" size="sm" @click="emit('clear-selection')">
          ← {{ t('port3d.actions.backToList') }}
        </AppButton>
      </div>
    </div>

    <!-- Directory of Interactive 3D Entities -->
    <div v-else class="entity-directory">
      <AppListRow
        v-for="item in inspectables"
        :key="item.id"
        :title="item.title"
        :subtitle="isEn() ? item.categoryEn : item.categoryVi"
        :active="selectedId === item.id"
        clickable
        @click="emit('focus-entity', item.id)"
      >
        <template #trailing>
          <AppBadge :variant="item.badgeVariant">{{ item.badge }}</AppBadge>
        </template>
      </AppListRow>
    </div>
  </AppCard>
</template>

<style scoped>
.selected-detail {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.detail-summary {
  font-size: var(--text-body-sm);
  line-height: var(--leading-relaxed);
  color: var(--muted);
}

.specs-list {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  padding: 0.7rem;
  border-radius: var(--radius-md);
  background: var(--background);
  border: 1px solid var(--border);
}

.spec-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 0.6rem;
  font-size: var(--text-caption);
}

.spec-key {
  color: var(--muted);
}

.spec-val {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  color: var(--foreground);
  text-align: right;
}

.live-kinematics-box {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.45rem;
  padding: 0.65rem;
  border-radius: var(--radius-md);
  background: var(--primary-light);
  border: 1px solid color-mix(in srgb, var(--primary) 28%, transparent);
}

.kin-row {
  display: flex;
  flex-direction: column;
  font-size: var(--text-badge);
  color: var(--muted);
}

.kin-val {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-weight: 700;
  font-size: var(--text-caption);
  color: var(--foreground);
}

.owner-tag {
  color: var(--primary);
}

.detail-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding-top: 0.25rem;
}

.entity-directory {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
</style>

