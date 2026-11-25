<script setup>
import { useTheme } from '@/composables/useTheme'

const { isDarkMode, toggleTheme } = useTheme()
</script>

<template>
  <header class="navbar">
    <div class="navbar-inner">
      <div class="brand">
        <div class="brand-logo">E</div>
        <span class="brand-name">EvonKit Vue</span>
      </div>

      <nav class="nav-links">
        <a href="#" class="nav-item active">Tổng quan</a>
        <a href="#" class="nav-item">Đơn hàng</a>
        <a href="#" class="nav-item">Khách hàng</a>
        <a href="#" class="nav-item">Cài đặt</a>
      </nav>

      <div class="navbar-actions">
        <button
          type="button"
          class="theme-toggle-btn"
          :title="isDarkMode ? 'Chuyển sang nền sáng' : 'Chuyển sang nền tối'"
          @click="toggleTheme"
        >
          {{ isDarkMode ? '☀️ Sáng' : '🌙 Tối' }}
        </button>

        <div class="user-profile">
          <div class="avatar" aria-hidden="true">U</div>
          <span class="username">Admin</span>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  background-color: var(--surface);
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 50;
}

.navbar-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.brand-logo {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background-color: var(--primary);
  color: var(--primary-foreground);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1rem;
}

.brand-name {
  font-weight: 600;
  font-size: var(--text-card-title);
  letter-spacing: var(--tracking-normal);
}

.nav-links {
  display: flex;
  gap: 1.5rem;
}

.nav-item {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--muted);
  transition: color 0.15s ease;
}

.nav-item:hover,
.nav-item.active {
  color: var(--foreground);
}

.navbar-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.theme-toggle-btn {
  font-size: 0.8125rem;
  padding: 0.35rem 0.65rem;
  border-radius: 6px;
  border: 1px solid var(--border);
  background-color: var(--background);
  color: var(--foreground);
  transition: background-color 0.15s ease;
}

.theme-toggle-btn:hover {
  background-color: var(--surface);
}

.user-profile {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: var(--border);
  color: var(--foreground);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8125rem;
  font-weight: 600;
}

.username {
  font-size: 0.875rem;
  font-weight: 500;
}

@media (max-width: 768px) {
  .nav-links {
    display: none;
  }
}
</style>

