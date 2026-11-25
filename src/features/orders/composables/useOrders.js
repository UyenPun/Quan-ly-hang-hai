import { ref, computed } from 'vue'
import { orderService } from '../services/order.service'

export function useOrders() {
  const orders = ref([])
  const stats = ref([])
  const isLoading = ref(false)
  const searchQuery = ref('')
  const selectedStatus = ref('all')

  // Tải dữ liệu ban đầu
  const initData = async () => {
    isLoading.value = true
    try {
      const [ordersData, statsData] = await Promise.all([
        orderService.getOrders(),
        orderService.getOrderStats()
      ])
      orders.value = ordersData
      stats.value = statsData
    } catch (error) {
      console.error('Lỗi khi tải dữ liệu đơn hàng:', error)
    } finally {
      isLoading.value = false
    }
  }

  // Danh sách đơn hàng đã qua bộ lọc & tìm kiếm
  const filteredOrders = computed(() => {
    return orders.value.filter(order => {
      const query = searchQuery.value.trim().toLowerCase()
      const matchesSearch = !query ||
        order.customer.toLowerCase().includes(query) ||
        order.id.toLowerCase().includes(query) ||
        order.email.toLowerCase().includes(query)

      const matchesStatus = selectedStatus.value === 'all' || order.status === selectedStatus.value

      return matchesSearch && matchesStatus
    })
  })

  // Thêm đơn hàng mới
  const addOrder = async (orderPayload) => {
    try {
      const created = await orderService.createOrder(orderPayload)
      orders.value.unshift(created)
      return { success: true, data: created }
    } catch (error) {
      console.error('Lỗi khi tạo đơn hàng:', error)
      return { success: false, error }
    }
  }

  return {
    orders,
    stats,
    isLoading,
    searchQuery,
    selectedStatus,
    filteredOrders,
    initData,
    addOrder
  }
}

