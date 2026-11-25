<script setup>
import { useI18n } from '@/composables/useI18n'

const { t } = useI18n()

// 4 phản hồi đối tác hàng hải (từ Ảnh 5)
const testimonials = [
  {
    quote:
      'Trước đây chúng tôi dùng 3 hệ thống riêng lẻ cho tàu, kho, và hóa đơn. Chuyển sang PUN Project, mọi dữ liệu gộp lại, nhân viên tiết kiệm 15 tiếng/tuần nhập dữ liệu thủ công. Chi phí vận chuyển giảm 23% chỉ trong 3 tháng đầu.',
    name: 'Lý Thanh Hải',
    role: 'Giám đốc Vận Hành',
    company: 'Công ty Nam Hải – TP. HCM',
    rating: 5,
    initials: 'LH',
    accentColor: '#2563eb'
  },
  {
    quote:
      'Tính năng theo dõi tàu realtime cứu chúng tôi nhiều lần. Phát hiện sớm 1 container hàng bị quá nhiệt và tàu lệch luồng, kịp thời thông báo cứu nạn bảo hiểm. Nếu không có PUN Project cảnh báo, chúng tôi đã chịu thiệt hại hơn 2 tỷ đồng.',
    name: 'Trương Minh Đức',
    role: 'CEO',
    company: 'Công ty Vận Tải Quốc Tế Mekong – Cần Thơ',
    rating: 5,
    initials: 'MĐ',
    accentColor: '#0d9488'
  },
  {
    quote:
      'Dashboard báo cáo trực quan giúp ban lãnh đạo nắm chính xác tình hình doanh thu từng chuyến hàng mà không cần chờ nhân viên làm báo cáo. Mọi quyết định điều động hoa tiêu và giải phóng tàu nhanh hơn 2–3 tuần.',
    name: 'Ngô Hương An',
    role: 'Trưởng Phòng Điều Hành Cảng',
    company: 'Tập Đoàn Logistics ABC – Hà Nội',
    rating: 5,
    initials: 'HA',
    accentColor: '#6366f1'
  },
  {
    quote:
      'Tích hợp trực tiếp với hệ thống cảng khiến quy trình thông quan giảm từ 5 ngày xuống dưới 3 ngày. Khách hàng và hoa tiêu rất hài lòng vì tàu cập cầu an toàn, giải tỏa áp lực lưu kho bãi đáng kể.',
    name: 'Phan Văn Sỹ',
    role: 'Quản Lý Cảng',
    company: 'Cảng Sài Gòn – TP. HCM',
    rating: 5,
    initials: 'VS',
    accentColor: '#0284c7'
  }
]
</script>

<template>
  <section id="testimonials" class="testimonials-section">
    <div class="testimonials-container">
      <!-- Section Header -->
      <div class="section-header">
        <div class="kicker-wrap">
          <span class="kicker-num">07</span>
          <span class="kicker-sep">/</span>
          <span class="kicker-text">ĐÁNH GIÁ THỰC TẾ ĐỐI TÁC</span>
        </div>
        <h2 class="section-title">
          Phản Hồi Từ <span class="title-highlight">Các Đối Tác Hàng Hải</span>
        </h2>
        <p class="section-desc">
          Những câu chuyện thực tế từ các công ty vận tải, đài hoa tiêu và doanh nghiệp logistics hàng đầu tại Việt Nam sau thời gian triển khai hệ thống.
        </p>
      </div>

      <!-- 2x2 Testimonials Cards Grid -->
      <div class="testimonials-grid">
        <div
          v-for="(item, index) in testimonials"
          :key="index"
          class="testimonial-card"
        >
          <!-- Stars rating -->
          <div class="rating-stars-row" aria-label="5 trên 5 sao">
            <span v-for="star in item.rating" :key="star" class="star-gold">★</span>
          </div>

          <!-- Quote -->
          <blockquote class="testimonial-quote">
            “{{ item.quote }}”
          </blockquote>

          <!-- Author info row -->
          <div class="author-row">
            <div
              class="author-avatar"
              :style="{ '--avatar-accent': item.accentColor }"
            >
              <span class="avatar-text">{{ item.initials }}</span>
            </div>
            <div class="author-meta">
              <span class="author-name">{{ item.name }}</span>
              <span class="author-role">{{ item.role }}, {{ item.company }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.testimonials-section {
  padding: 4.5rem 0 3.5rem;
  border-bottom: 1px solid var(--border);
}

.testimonials-container {
  width: 100%;
}

.section-header {
  margin-bottom: 2.75rem;
}

.kicker-wrap {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-family: var(--font-sans);
  font-size: var(--text-kicker);
  font-weight: var(--font-bold);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--primary-text, var(--primary));
  margin-bottom: 0.75rem;
}

.kicker-num {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-weight: var(--font-bold);
  color: var(--primary-text, var(--primary));
}

.kicker-sep {
  color: color-mix(in srgb, var(--foreground) 68%, var(--background));
}

.section-title {
  font-family: var(--font-sans);
  font-size: var(--text-h1);
  font-weight: var(--font-extrabold);
  line-height: var(--leading-tight);
  letter-spacing: var(--tracking-tight);
  color: var(--foreground);
  margin-bottom: 0.85rem;
}

.title-highlight {
  color: var(--primary);
  position: relative;
  display: inline-block;
}

.section-desc {
  font-family: var(--font-sans);
  font-size: var(--text-body);
  line-height: var(--leading-relaxed);
  color: color-mix(in srgb, var(--foreground) 72%, var(--background));
  max-width: 760px;
}

/* 2x2 Grid */
.testimonials-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}

@media (max-width: 840px) {
  .testimonials-grid {
    grid-template-columns: 1fr;
  }
}

.testimonial-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg, 14px);
  padding: 1.85rem;
  box-shadow: var(--card-shadow, 0 1px 3px rgba(0, 0, 0, 0.05), 0 4px 16px rgba(0, 0, 0, 0.04));
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.25rem;
  transition: all 0.2s ease;
}

.testimonial-card:hover {
  border-color: color-mix(in srgb, var(--primary) 35%, var(--border));
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.08);
}

.rating-stars-row {
  display: flex;
  gap: 0.2rem;
}

.star-gold {
  color: #f59e0b;
  font-size: var(--text-card-title);
  line-height: 1;
}

.testimonial-quote {
  font-family: var(--font-sans);
  font-size: var(--text-body);
  line-height: var(--leading-relaxed);
  color: var(--foreground);
  margin: 0;
  font-style: italic;
  flex: 1;
}

.author-row {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding-top: 1rem;
  border-top: 1px solid color-mix(in srgb, var(--border) 70%, transparent);
}

.author-avatar {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 2px solid color-mix(in srgb, var(--avatar-accent, var(--primary)) 45%, var(--border));
  background: color-mix(in srgb, var(--avatar-accent, var(--primary)) 10%, var(--surface));
  color: color-mix(in srgb, var(--avatar-accent, var(--primary)) 72%, var(--foreground));
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

:global(.dark) .author-avatar {
  background: color-mix(in srgb, var(--avatar-accent, var(--primary)) 16%, var(--surface));
  color: color-mix(in srgb, var(--avatar-accent, var(--primary)) 55%, var(--foreground));
}

.avatar-text {
  font-family: var(--font-mono);
  font-size: var(--text-body-sm);
  font-weight: var(--font-bold);
  line-height: 1;
}

.author-meta {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  min-width: 0;
}

@media (max-width: 640px) {
  .testimonial-card {
    padding: 1.25rem;
  }
}

.author-name {
  font-family: var(--font-sans);
  font-size: var(--text-body);
  font-weight: var(--font-bold);
  color: var(--foreground);
}

.author-role {
  font-family: var(--font-sans);
  font-size: var(--text-caption);
  color: var(--muted);
}
</style>

