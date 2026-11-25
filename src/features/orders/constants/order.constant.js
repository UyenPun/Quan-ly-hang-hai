export const ORDER_STATUS = {
  SUCCESS: 'success',
  WARNING: 'warning',
  DANGER: 'danger',
  INFO: 'info'
}

export const ORDER_STATUS_MAP = {
  [ORDER_STATUS.SUCCESS]: {
    label: 'Hoàn thành',
    variant: 'success'
  },
  [ORDER_STATUS.WARNING]: {
    label: 'Đang xử lý',
    variant: 'warning'
  },
  [ORDER_STATUS.DANGER]: {
    label: 'Đã hủy',
    variant: 'danger'
  },
  [ORDER_STATUS.INFO]: {
    label: 'Chờ thanh toán',
    variant: 'info'
  }
}

export const ORDER_STATUS_FILTER_OPTIONS = [
  { value: 'all', label: 'Tất cả trạng thái' },
  { value: ORDER_STATUS.SUCCESS, label: 'Hoàn thành' },
  { value: ORDER_STATUS.WARNING, label: 'Đang xử lý' },
  { value: ORDER_STATUS.DANGER, label: 'Đã hủy' },
  { value: ORDER_STATUS.INFO, label: 'Chờ thanh toán' }
]

