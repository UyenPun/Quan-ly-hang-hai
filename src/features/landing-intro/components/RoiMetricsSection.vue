<script setup>
import { useI18n } from '@/composables/useI18n'

const { t } = useI18n()

// 4 chỉ số thống kê thực tế lớn (từ Ảnh 4)
const bigStats = [
  {
    value: '450+',
    label: 'Công ty logistics & hãng tàu',
    desc: 'Đang kết nối vận hành luồng hàng hải hàng ngày'
  },
  {
    value: '25.3%',
    label: 'Giảm chi phí vận chuyển TB',
    desc: 'Nhờ tối ưu hóa luồng lạch & cắt giảm giờ neo chờ'
  },
  {
    value: '40.7%',
    label: 'Tăng tốc độ thông quan',
    desc: 'Rút ngắn quy trình từ 5 ngày xuống dưới 3 ngày'
  },
  {
    value: '97.8%',
    label: 'Khách hàng & đối tác hài lòng',
    desc: 'Đánh giá 5 sao về độ tin cậy và minh bạch hải trình'
  }
]

// 6 lợi ích cốt lõi từ nền tảng (từ Ảnh 3)
const benefits = [
  {
    icon: '📉',
    title: 'Giảm 25% Chi Phí Vận Chuyển',
    desc: 'Tối ưu tuyến đường, lịch trình tàu cập cảng và sử dụng không gian container hiệu quả hơn. Hệ thống AI học hỏi từ mỗi hải trình để cải thiện liên tục.'
  },
  {
    icon: '⚡',
    title: 'Tăng Tốc Độ Thông Quan 40%',
    desc: 'Kết nối trực tiếp với hệ thống hải quan và cảng biển. Tài liệu điện tử được gửi tự động, giảm chờ đợi và thủ tục thủ công từ 5 ngày xuống 3 ngày.'
  },
  {
    icon: '🛡️',
    title: 'Giảm Rủi Ro Hàng Hóa & Đâm Va',
    desc: 'Theo dõi vị trí và tình trạng container liên tục. Tính toán khoảng cách đâm va an toàn CPA/TCPA, phát hiện sớm hư hỏng hoặc sự cố bất thường.'
  },
  {
    icon: '📋',
    title: 'Giảm 60% Công Việc Hành Chính',
    desc: 'Tự động hóa nhập dữ liệu, tạo báo cáo nhật ký luồng, cập nhật tồn kho bến bãi. Nhân viên tập trung vào công việc chiến lược thay vì lặp lại thủ công.'
  },
  {
    icon: '✨',
    title: 'Tăng Mức Độ Hài Lòng Khách Hàng',
    desc: 'Khách hàng tự theo dõi chuyến hàng qua cổng thông tin thời gian thực, biết chính xác thời gian tàu cập cảng. Tính minh bạch cao tạo niềm tin và tái hợp tác.'
  },
  {
    icon: '🌐',
    title: 'Tuân Thủ Quy Định Quốc Tế',
    desc: 'Tự động cập nhật quy định IMO, chuẩn hải đồ IHO S-57/S-63 và quy chế cảng biển mới nhất. Đảm bảo toàn bộ đội tàu tuân thủ pháp luật hàng hải quốc tế.'
  }
]
</script>

<template>
  <section id="metrics" class="roi-metrics-section">
    <div class="metrics-container">
      <!-- Section Header -->
      <div class="section-header">
        <div class="kicker-wrap">
          <span class="kicker-num">05</span>
          <span class="kicker-sep">/</span>
          <span class="kicker-text">KẾT QUẢ THỰC CHỨNG & HIỆU SUẤT</span>
        </div>
        <h2 class="section-title">
          Kết Quả Thực Tế Từ Các Đơn Vị <span class="title-highlight">Đã Sử Dụng</span>
        </h2>
        <p class="section-desc">
          Những con số này không phải cam kết lý thuyết — chúng là kết quả thực tế đo đạc sau 6–12 tháng vận hành trên hệ thống điều phối PUN Project từ các công ty vận tải, đài VTS và logistics tại Việt Nam.
        </p>
      </div>

      <!-- 4 Big Stat Cards Row -->
      <div class="big-stats-grid">
        <div
          v-for="(stat, index) in bigStats"
          :key="index"
          class="stat-big-card"
        >
          <div class="stat-number-wrap">
            <span class="stat-value">{{ stat.value }}</span>
          </div>
          <h3 class="stat-label">{{ stat.label }}</h3>
          <p class="stat-desc">{{ stat.desc }}</p>
        </div>
      </div>

      <!-- 6 Core Benefits Cards Grid (Ảnh 3) -->
      <div class="benefits-sub-header">
        <h3 class="benefits-heading">Lợi Ích Thực Tế Từ Nền Tảng Điều Phối Hàng Hải</h3>
        <p class="benefits-subtext">6 cách PUN Project tối ưu hóa hiệu suất và cắt giảm chi phí vận hành luồng lạch</p>
      </div>

      <div class="benefits-grid">
        <div
          v-for="(card, bIdx) in benefits"
          :key="bIdx"
          class="benefit-card"
        >
          <div class="benefit-icon-wrap" aria-hidden="true">
            <span class="benefit-emoji">{{ card.icon }}</span>
          </div>
          <h4 class="benefit-title">{{ card.title }}</h4>
          <p class="benefit-desc">{{ card.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.roi-metrics-section {
  padding: 4.5rem 0 3.5rem;
  border-bottom: 1px solid var(--border);
}

.metrics-container {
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

/* 4 Big Stat Cards */
.big-stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
  margin-bottom: 3.5rem;
}

@media (max-width: 1024px) {
  .big-stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 580px) {
  .big-stats-grid {
    grid-template-columns: 1fr;
  }
}

.stat-big-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg, 14px);
  padding: 1.75rem 1.5rem;
  box-shadow: var(--card-shadow, 0 1px 3px rgba(0, 0, 0, 0.05), 0 4px 16px rgba(0, 0, 0, 0.04));
  display: flex;
  flex-direction: column;
  transition: all 0.2s ease;
  position: relative;
  overflow: hidden;
}

.stat-big-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: var(--primary);
  opacity: 0;
  transition: opacity 0.2s ease;
}

.stat-big-card:hover {
  border-color: color-mix(in srgb, var(--primary) 40%, var(--border));
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.08);
}

.stat-big-card:hover::before {
  opacity: 1;
}

.stat-number-wrap {
  margin-bottom: 0.75rem;
}

.stat-value {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  font-size: var(--text-h1);
  font-weight: var(--font-bold);
  color: var(--primary);
  line-height: 1.1;
  letter-spacing: var(--tracking-tight);
}

.stat-label {
  font-family: var(--font-sans);
  font-size: var(--text-card-title);
  font-weight: var(--font-bold);
  color: var(--foreground);
  line-height: var(--leading-normal);
  margin-bottom: 0.4rem;
}

.stat-desc {
  font-family: var(--font-sans);
  font-size: var(--text-body-sm);
  line-height: var(--leading-relaxed);
  color: var(--muted);
  margin: 0;
}

/* Benefits Sub Header */
.benefits-sub-header {
  margin-bottom: 2rem;
  padding-top: 1rem;
}

.benefits-heading {
  font-family: var(--font-sans);
  font-size: var(--text-h2);
  font-weight: var(--font-bold);
  line-height: var(--leading-snug);
  letter-spacing: var(--tracking-tight);
  color: var(--foreground);
  margin-bottom: 0.4rem;
}

.benefits-subtext {
  font-family: var(--font-sans);
  font-size: var(--text-body);
  color: color-mix(in srgb, var(--foreground) 72%, var(--background));
}

/* 6 Benefits Grid */
.benefits-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

@media (max-width: 960px) {
  .benefits-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .benefits-grid {
    grid-template-columns: 1fr;
  }
}

.benefit-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg, 14px);
  padding: 1.65rem 1.45rem;
  box-shadow: var(--card-shadow, 0 1px 3px rgba(0, 0, 0, 0.05), 0 4px 16px rgba(0, 0, 0, 0.04));
  transition: all 0.2s ease;
  display: flex;
  flex-direction: column;
}

.benefit-card:hover {
  border-color: color-mix(in srgb, var(--primary) 35%, var(--border));
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.08);
}

.benefit-icon-wrap {
  width: 44px;
  height: 44px;
  border-radius: var(--radius-md, 10px);
  background: color-mix(in srgb, var(--primary) 10%, transparent);
  border: 1px solid color-mix(in srgb, var(--primary) 20%, transparent);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.15rem;
}

.benefit-emoji {
  font-size: var(--text-h3);
}

.benefit-title {
  font-family: var(--font-sans);
  font-size: var(--text-card-title);
  font-weight: var(--font-bold);
  line-height: var(--leading-normal);
  color: var(--foreground);
  margin-bottom: 0.5rem;
}

.benefit-desc {
  font-family: var(--font-sans);
  font-size: var(--text-body-sm);
  line-height: var(--leading-relaxed);
  color: var(--muted);
  margin: 0;
}

@media (max-width: 640px) {
  .stat-big-card,
  .benefit-card {
    padding: 1.25rem;
  }
}
</style>

