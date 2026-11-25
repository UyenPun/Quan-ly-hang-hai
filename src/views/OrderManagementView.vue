<script setup>
import { ref, onMounted } from 'vue'
import { AppButton } from '@/components/ui'
import { useOrders } from '@/features/orders/composables/useOrders'
import OrderStats from '@/features/orders/components/OrderStats.vue'
import OrderFilterBar from '@/features/orders/components/OrderFilterBar.vue'
import OrderTable from '@/features/orders/components/OrderTable.vue'
import OrderCreateModal from '@/features/orders/components/OrderCreateModal.vue'

const {
  orders,
  stats,
  isLoading,
  searchQuery,
  selectedStatus,
  filteredOrders,
  initData,
  addOrder
} = useOrders()

const isCreateModalOpen = ref(false)

onMounted(() => {
  initData()
})

const handleCreateOrder = async (orderPayload) => {
  await addOrder(orderPayload)
}

const handleViewOrder = (order) => {
  alert(`Xem chi tiết đơn hàng: ${order.id} - ${order.customer}`)
}
</script>

<template>
  <div class="orders-view">
    <!-- Page Header -->
    <header class="page-header">
      <div class="header-content">
        <h1 class="page-title">Quản lý Đơn hàng</h1>
        <p class="page-desc">
          Theo dõi doanh thu, trạng thái xử lý và danh sách đơn mua gần nhất.
        </p>
      </div>

      <div class="header-actions">
        <AppButton variant="secondary" size="md">
          Xuất dữ liệu
        </AppButton>
        <AppButton variant="primary" size="md" @click="isCreateModalOpen = true">
          + Tạo đơn mới
        </AppButton>
      </div>
    </header>

    <!-- Thống kê KPI -->
    <OrderStats :stats="stats" />

    <!-- Bảng danh sách đơn hàng -->
    <section class="table-section">
      <OrderTable
        :orders="filteredOrders"
        :total-count="orders.length"
        :is-loading="isLoading"
        @view="handleViewOrder"
      >
        <template #filter>
          <OrderFilterBar
            v-model:search-query="searchQuery"
            v-model:selected-status="selectedStatus"
          />
        </template>
      </OrderTable>
    </section>

    <!-- Modal tạo đơn mới -->
    <OrderCreateModal
      v-model="isCreateModalOpen"
      @submit="handleCreateOrder"
    />
  </div>
</template>

<style scoped>
.orders-view {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.page-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1.5rem;
  flex-wrap: wrap;
}

.page-title {
  font-size: 1.75rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.page-desc {
  color: var(--muted);
  font-size: 0.9375rem;
  margin-top: 0.25rem;
}

.header-actions {
  display: flex;
  gap: 0.75rem;
}

@media (max-width: 768px) {
  .page-header {
    flex-direction: column;
  }
}
</style>

