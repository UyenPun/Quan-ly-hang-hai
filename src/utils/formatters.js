/**
 * Định dạng số tiền sang chuẩn tiền tệ Việt Nam (VNĐ)
 * @param {number|string} amount
 * @returns {string}
 */
export const formatCurrency = (amount) => {
  const numericAmount = Number(amount)
  if (isNaN(numericAmount)) return '0 ₫'
  return `${numericAmount.toLocaleString('vi-VN')} ₫`
}

/**
 * Tạo mã định danh duy nhất (ID) ngẫu nhiên
 * @param {string} prefix
 * @returns {string}
 */
export const generateId = (prefix = 'ID') => {
  const randomNum = Math.floor(1000 + Math.random() * 9000)
  return `${prefix}-${randomNum}`
}

