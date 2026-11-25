<script setup>
import { AppInput } from '@/components/ui'
import { ORDER_STATUS_FILTER_OPTIONS } from '../constants/order.constant'

defineProps({
  searchQuery: {
    type: String,
    default: ''
  },
  selectedStatus: {
    type: String,
    default: 'all'
  }
})

defineEmits(['update:searchQuery', 'update:selectedStatus'])
</script>

<template>
  <div class="table-filter-bar">
    <div class="search-box">
      <AppInput
        :model-value="searchQuery"
        placeholder="Tìm theo mã đơn, tên, email..."
        @update:model-value="$emit('update:searchQuery', $event)"
      />
    </div>

    <div class="select-box">
      <select
        :value="selectedStatus"
        class="app-select"
        @change="$emit('update:selectedStatus', $event.target.value)"
      >
        <option
          v-for="opt in ORDER_STATUS_FILTER_OPTIONS"
          :key="opt.value"
          :value="opt.value"
        >
          {{ opt.label }}
        </option>
      </select>
    </div>
  </div>
</template>

<style scoped>
.table-filter-bar {
  display: flex;
  gap: 0.75rem;
  align-items: center;
  flex-wrap: wrap;
}

.search-box {
  min-width: 280px;
}

.app-select {
  height: 38px;
  padding: 0 0.75rem;
  border-radius: var(--radius-md, 8px);
  border: 1px solid var(--border);
  background-color: var(--surface);
  color: var(--foreground);
  font-size: 0.875rem;
  outline: none;
  cursor: pointer;
  transition: border-color 0.15s ease;
}

.app-select:focus {
  border-color: var(--primary);
}

@media (max-width: 768px) {
  .table-filter-bar {
    width: 100%;
  }
  .search-box {
    width: 100%;
  }
  .select-box {
    width: 100%;
  }
  .app-select {
    width: 100%;
  }
}
</style>

