<script setup>
import { AppCard, AppBadge, AppButton } from '@/components/ui'
import { ORDER_STATUS_MAP } from '../constants/order.constant'
import { formatCurrency } from '@/utils/formatters'

defineProps({
  orders: {
    type: Array,
    default: () => []
  },
  totalCount: {
    type: Number,
    default: 0
  },
  isLoading: {
    type: Boolean,
    default: false
  }
})

defineEmits(['view'])

const getStatusInfo = (status) => {
  return ORDER_STATUS_MAP[status] || { label: status, variant: 'neutral' }
}
</script>

<template>
  <AppCard title="Danh sách đơn đặt hàng" subtitle="Cập nhật tự động theo thời gian thực">
    <template #header>
      <slot name="filter" />
    </template>

    <div class="table-wrapper">
      <table class="data-table">
        <thead>
          <tr>
            <th>Mã đơn</th>
            <th>Khách hàng</th>
            <th>Ngày tạo</th>
            <th>Tổng tiền</th>
            <th>Trạng thái</th>
            <th class="text-right">Thao tác</th>
          </tr>
        </thead>
        <tbody>
          <!-- Loading state -->
          <tr v-if="isLoading">
            <td colspan="6" class="loading-state">
              Đang tải danh sách đơn hàng...
            </td>
          </tr>

          <!-- Data rows -->
          <tr v-else-if="orders.length > 0" v-for="order in orders" :key="order.id">
            <td class="font-medium text-id">{{ order.id }}</td>
            <td>
              <div class="customer-info">
                <div class="customer-name">{{ order.customer }}</div>
                <div class="customer-email text-muted">{{ order.email }}</div>
              </div>
            </td>
            <td class="text-muted">{{ order.date }}</td>
            <td class="font-medium">{{ formatCurrency(order.total) }}</td>
            <td>
              <AppBadge :variant="getStatusInfo(order.status).variant" dot>
                {{ getStatusInfo(order.status).label }}
              </AppBadge>
            </td>
            <td class="text-right">
              <AppButton variant="ghost" size="sm" @click="$emit('view', order)">
                Xem
              </AppButton>
            </td>
          </tr>

          <!-- Empty state -->
          <tr v-else>
            <td colspan="6" class="empty-state">
              <div class="empty-content">
                <p class="empty-title">Không tìm thấy đơn hàng nào</p>
                <p class="text-muted text-sm">Thử thay đổi từ khóa tìm kiếm hoặc bỏ chọn bộ lọc trạng thái.</p>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <template #footer>
      <div class="pagination">
        <span class="pagination-info text-muted">
          Hiển thị {{ orders.length }} của {{ totalCount }} đơn hàng
        </span>
        <div class="pagination-buttons">
          <AppButton variant="outline" size="sm" :disabled="true">
            Trước
          </AppButton>
          <AppButton variant="outline" size="sm">
            Sau
          </AppButton>
        </div>
      </div>
    </template>
  </AppCard>
</template>

<style scoped>
.table-wrapper {
  overflow-x: auto;
}

.data-table {
  width: 100%;
  font-size: 0.875rem;
}

.data-table th {
  text-align: left;
  padding: 0.75rem 1rem;
  color: var(--muted);
  font-weight: 500;
  font-size: 0.8125rem;
  border-bottom: 1px solid var(--border);
}

.data-table td {
  padding: 1rem;
  border-bottom: 1px solid var(--border);
  vertical-align: middle;
}

.data-table tr:last-child td {
  border-bottom: none;
}

.text-id {
  font-variant-numeric: tabular-nums;
}

.customer-info {
  display: flex;
  flex-direction: column;
}

.customer-name {
  font-weight: 500;
}

.customer-email {
  font-size: 0.75rem;
}

.text-right {
  text-align: right;
}

.font-medium {
  font-weight: 500;
}

.empty-state,
.loading-state {
  text-align: center;
  padding: 3rem 1rem !important;
  color: var(--muted);
}

.empty-title {
  font-weight: 600;
  color: var(--foreground);
  margin-bottom: 0.25rem;
}

.pagination {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.pagination-buttons {
  display: flex;
  gap: 0.5rem;
}
</style>

