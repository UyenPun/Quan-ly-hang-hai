import { ORDER_STATUS } from '../constants/order.constant'
import { generateId, formatCurrency } from '@/utils/formatters'

const INITIAL_MOCK_ORDERS = [
  { id: 'ORD-8921', customer: 'Nguyễn Văn An', email: 'an.nguyen@example.com', date: '18/11/2026', total: 1250000, status: ORDER_STATUS.SUCCESS },
  { id: 'ORD-8920', customer: 'Trần Thị Mai', email: 'mai.tran@example.com', date: '17/11/2026', total: 450000, status: ORDER_STATUS.WARNING },
  { id: 'ORD-8919', customer: 'Lê Hoàng Nam', email: 'nam.le@example.com', date: '17/11/2026', total: 2890000, status: ORDER_STATUS.SUCCESS },
  { id: 'ORD-8918', customer: 'Phạm Thu Hà', email: 'ha.pham@example.com', date: '16/11/2026', total: 820000, status: ORDER_STATUS.DANGER },
  { id: 'ORD-8917', customer: 'Võ Minh Quân', email: 'quan.vo@example.com', date: '15/11/2026', total: 640000, status: ORDER_STATUS.INFO }
]

const INITIAL_STATS = [
  {
    id: 'stat-revenue',
    label: 'Doanh thu tuần',
    value: '58.420.000 ₫',
    trend: '+14.2%',
    trendType: 'success',
    meta: 'So với 51.100.000 ₫ tuần trước'
  },
  {
    id: 'stat-completed',
    label: 'Tổng đơn hoàn thành',
    value: '124',
    trend: '+8.5%',
    trendType: 'success',
    meta: 'Đạt 95% mục tiêu tháng'
  },
  {
    id: 'stat-customers',
    label: 'Khách hàng mới',
    value: '86',
    trend: '+22',
    trendType: 'info',
    meta: 'Trong 7 ngày qua'
  },
  {
    id: 'stat-cancellation',
    label: 'Tỷ lệ hủy đơn',
    value: '2.4%',
    trend: '-1.8%',
    trendType: 'danger',
    meta: 'Mức an toàn cho phép'
  }
]

export const orderService = {
  /**
   * Lấy danh sách đơn hàng
   * @returns {Promise<Array>}
   */
  async getOrders() {
    // Giả lập độ trễ mạng nhẹ (Mock API latency)
    return [...INITIAL_MOCK_ORDERS]
  },

  /**
   * Tạo đơn hàng mới
   * @param {Object} payload
   * @returns {Promise<Object>}
   */
  async createOrder(payload) {
    const newOrder = {
      id: generateId('ORD'),
      customer: payload.customer,
      email: payload.email || 'khach@example.com',
      date: 'Hôm nay',
      total: Number(payload.amount) || 0,
      status: ORDER_STATUS.WARNING,
      note: payload.note || ''
    }
    return newOrder
  },

  /**
   * Lấy các chỉ số KPI thống kê
   * @returns {Promise<Array>}
   */
  async getOrderStats() {
    return [...INITIAL_STATS]
  }
}

