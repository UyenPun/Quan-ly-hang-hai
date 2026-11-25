import { AUTH_PORTAL_TARGET_MAP, DEFAULT_AUTH_PORTAL } from '../constants/auth.constant'

/**
 * Tầng giao tiếp dịch vụ xác thực (Auth Service).
 * TODO: Thay thế các hàm giả lập bên dưới bằng lời gọi API thực tế từ backend.
 */
export const authService = {
  async authenticateWithCredentials({ email, password, portal = DEFAULT_AUTH_PORTAL }) {
    // Giả lập độ trễ mạng ~900ms để giao diện hiển thị spinner mượt mà trước khi chuyển trang
    await new Promise((resolve) => setTimeout(resolve, 900))

    // Tài khoản kiểm thử lỗi sai thông tin (dùng để kiểm chứng trạng thái lỗi bảo mật)
    if (email.trim().toLowerCase().startsWith('sai@') || password.length < 6) {
      const error = new Error('INVALID_CREDENTIALS')
      error.code = 'INVALID_CREDENTIALS'
      throw error
    }

    return {
      user: {
        email: email.trim(),
        portal
      },
      targetTab: AUTH_PORTAL_TARGET_MAP[portal] || 'map'
    }
  },

  async authenticateWithGoogle({ portal = DEFAULT_AUTH_PORTAL }) {
    // TODO: Kết nối OAuth2 / Google Identity ở backend theo cấu hình đơn vị
    await new Promise((resolve) => setTimeout(resolve, 600))

    return {
      provider: 'google',
      portal,
      targetTab: AUTH_PORTAL_TARGET_MAP[portal] || 'map'
    }
  },

  async requestPasswordReset({ email }) {
    // TODO: Kết nối endpoint gửi mã đặt lại mật khẩu 6 số tới email công vụ
    return {
      email: email?.trim() || ''
    }
  },

  async requestAccountAccess({ portal = DEFAULT_AUTH_PORTAL }) {
    // TODO: Mở biểu mẫu hoặc chuyển tới đầu mối quản trị cấp tài khoản VTS
    return {
      portal
    }
  }
}
