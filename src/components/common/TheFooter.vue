<script setup>
import { useI18n } from '@/composables/useI18n'

const { t } = useI18n()

defineProps({
  cursorCoordinate: {
    type: String,
    default: '10°15\'32"N 107°05\'18"E'
  },
  connectedVessels: {
    type: Number,
    default: 24
  }
})
</script>

<template>
  <footer class="maritime-footer" role="contentinfo" aria-label="Thanh trạng thái hàng hải">
    <!-- Trạng thái vệ tinh & trạm -->
    <div class="footer-left-group">
      <div class="status-item">
        <span class="live-dot" aria-hidden="true"></span>
        <span class="status-text">AIS Satellite: <strong>{{ t('common.footer.live') }}</strong></span>
      </div>

      <div class="status-item separator hide-tablet">
        <span class="status-text">{{ t('common.footer.station') }} <strong>{{ t('common.footer.stationName') }}</strong></span>
      </div>

      <div class="status-item separator hide-mobile">
        <span class="status-text">{{ t('common.footer.sync') }} <strong>{{ t('common.footer.syncAgo') }}</strong></span>
      </div>

      <div class="status-item separator hide-mobile">
        <span class="status-text">{{ t('common.footer.vesselsOnline') }} <strong>{{ connectedVessels }} / {{ connectedVessels }}</strong></span>
      </div>
    </div>

    <!-- Tọa độ trỏ chuột & phím tắt -->
    <div class="footer-right-group">
      <div class="status-item">
        <span class="coordinate-text">{{ t('common.footer.coord') }} <strong>{{ cursorCoordinate }}</strong></span>
      </div>

      <div class="status-item separator hide-tablet">
        <span class="hotkey-pill"><kbd>Ctrl</kbd> + <kbd>K</kbd> {{ t('common.footer.quickSearch') }}</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.maritime-footer {
  height: 32px;
  flex-shrink: 0;
  background-color: var(--surface);
  border-top: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1rem;
  gap: 0.75rem;
  font-size: 0.75rem;
  color: var(--muted);
  user-select: none;
  z-index: 100;
  position: relative;
  white-space: nowrap;
  overflow: hidden;
}

.footer-left-group,
.footer-right-group {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  min-width: 0;
}

.status-item {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  white-space: nowrap;
}

.status-item.separator {
  padding-left: 0.75rem;
  border-left: 1px solid var(--border);
}

.live-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background-color: var(--success);
  display: inline-block;
  flex-shrink: 0;
}

.coordinate-text {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-size: 0.75rem;
}

.hotkey-pill kbd {
  background-color: var(--background);
  border: 1px solid var(--border);
  border-radius: 3px;
  padding: 1px 4px;
  font-size: 0.6875rem;
  font-family: var(--font-mono);
  color: var(--foreground);
}

@media (max-width: 1199px) {
  .hide-tablet {
    display: none;
  }
}

@media (max-width: 767px) {
  .hide-mobile {
    display: none;
  }
}

@media (max-width: 479px) {
  .footer-right-group {
    display: none;
  }
}
</style>

