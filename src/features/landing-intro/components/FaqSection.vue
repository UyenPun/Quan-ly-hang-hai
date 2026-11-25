<script setup>
import { ref } from 'vue'
import { useI18n } from '@/composables/useI18n'

const { t } = useI18n()

// Chỉ số accordion đang mở (mặc định mở câu 1)
const openIndex = ref(0)

const toggleItem = (index) => {
  if (openIndex.value === index) {
    openIndex.value = -1
  } else {
    openIndex.value = index
  }
}

// 6 câu hỏi thường gặp (từ Ảnh 6)
const faqs = [
  {
    q: 'PUN Project có hoạt động với tất cả cảng biển & luồng hàng hải tại Việt Nam không?',
    a: 'Có. Hệ thống tích hợp toàn diện dữ liệu hải đồ điện tử ENC (chuẩn IHO S-57 / S-63) cho cả 3 cụm cảng biển trọng điểm: Nhóm 1 (Hải Phòng - Quảng Ninh), Nhóm 4 (TP. HCM - Cái Mép Thị Vải - Vũng Tàu), và Nhóm 5 (Đồng bằng Sông Cửu Long). Hệ thống tương thích 100% với trạm AIS bờ của Cục Hàng hải Việt Nam và các đài hoa tiêu khu vực.'
  },
  {
    q: 'Chuyển dữ liệu từ hệ thống cũ sang PUN Project có an toàn không?',
    a: 'Hoàn toàn an toàn. Toàn bộ dữ liệu được mã hóa đầu cuối theo chuẩn bảo mật AES-256 và tuân thủ tuyệt đối giao thức khóa bảo mật IHO S-63. Quy trình di chuyển (migration) dữ liệu hải trình, hồ sơ đội tàu và lịch sử cập cảng diễn ra tự động song song, không làm gián đoạn bất kỳ ca trực hàng hải nào.'
  },
  {
    q: 'Nếu mất kết nối Internet, hệ thống có tiếp tục hoạt động được không?',
    a: 'Có. PUN Project hỗ trợ cơ chế Offline Caching và đồng bộ mạng nội bộ trạm bờ VTS (Local Mesh). Khi đường truyền Internet gặp sự cố, trạm điều hành vẫn tiếp nhận và giải mã trực tiếp tín hiệu VHF AIS / Radar từ đài bờ bình thường. Toàn bộ dữ liệu sẽ tự động đồng bộ hóa lên đám mây ngay khi có kết nối trở lại.'
  },
  {
    q: 'Chế độ hỗ trợ kỹ thuật và cam kết dịch vụ (SLA) như thế nào?',
    a: 'Chúng tôi cung cấp dịch vụ hỗ trợ kỹ thuật 24/7/365 với hotline chuyên trách phục vụ các đài chỉ huy VTS và trung tâm khai thác cảng. Cam kết thời gian phản hồi sự cố mức 1 (P1 - nguy cơ an toàn luồng lạch) trong vòng dưới 15 phút, đồng thời sẵn sàng đội ngũ kỹ sư hàng hải hỗ trợ tại trạm hiện trường.'
  },
  {
    q: 'Chi phí triển khai và phương thức định giá như thế nào?',
    a: 'PUN Project được thiết kế theo các gói mô-đun linh hoạt: từ gói Trạm Cảng Đơn (Single Terminal) dành cho các bến thủy nội địa đến gói Enterprise VTS điều phối luồng hàng hải quốc gia. Chi phí được tính toán minh bạch dựa trên quy mô số lượng luồng giám sát và bến bãi, cam kết không phát sinh chi phí ẩn.'
  },
  {
    q: 'Doanh nghiệp có thể nâng cấp, thay đổi quy mô hoặc hủy gói bất cứ lúc nào không?',
    a: 'Có. Khách hàng hoàn toàn chủ động mở rộng số lượng luồng quản lý, bổ sung thêm trạm radar AIS vệ tinh hoặc dừng gói bất cứ lúc nào với chính sách chuyển đổi linh hoạt. Dữ liệu hải trình và báo cáo của doanh nghiệp luôn được lưu trữ an toàn và có thể trích xuất đầy đủ sang các định dạng chuẩn quốc tế.'
  }
]
</script>

<template>
  <section id="faq" class="faq-section">
    <div class="faq-container">
      <!-- Section Header -->
      <div class="section-header">
        <div class="kicker-wrap">
          <span class="kicker-num">08</span>
          <span class="kicker-sep">/</span>
          <span class="kicker-text">GIẢI ĐÁP THẮC MẮC</span>
        </div>
        <h2 class="section-title">
          Câu Hỏi <span class="title-highlight">Thường Gặp (FAQ)</span>
        </h2>
        <p class="section-desc">
          Giải đáp chi tiết về khả năng tương thích luồng lạch, bảo mật hải đồ chuẩn quốc tế và quy trình vận hành hệ thống điều phối PUN Project.
        </p>
      </div>

      <!-- FAQ Accordion List -->
      <div class="faq-accordion-list" role="region" aria-label="Danh sách câu hỏi thường gặp">
        <div
          v-for="(faq, index) in faqs"
          :key="index"
          class="faq-item"
          :class="{ 'is-open': openIndex === index }"
        >
          <button
            type="button"
            class="faq-trigger"
            :aria-expanded="openIndex === index"
            @click="toggleItem(index)"
          >
            <span class="faq-question">{{ faq.q }}</span>
            <span class="faq-chevron" aria-hidden="true">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M4 6L8 10L12 6"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </span>
          </button>

          <div
            v-show="openIndex === index"
            class="faq-content"
          >
            <p class="faq-answer">{{ faq.a }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.faq-section {
  padding: 4.5rem 0 3.5rem;
  border-bottom: 1px solid var(--border);
}

.faq-container {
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

/* Accordion List */
.faq-accordion-list {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.faq-item {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg, 12px);
  overflow: hidden;
  transition: all 0.2s ease;
  box-shadow: var(--card-shadow, 0 1px 3px rgba(0, 0, 0, 0.04));
}

.faq-item:hover {
  border-color: color-mix(in srgb, var(--primary) 35%, var(--border));
}

.faq-item.is-open {
  border-color: color-mix(in srgb, var(--primary) 50%, var(--border));
  background: color-mix(in srgb, var(--primary) 2%, var(--surface));
}

.faq-trigger {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1.25rem;
  padding: 1.25rem 1.5rem;
  background: transparent;
  border: none;
  cursor: pointer;
  text-align: left;
  color: var(--foreground);
}

.faq-question {
  font-family: var(--font-sans);
  font-size: var(--text-card-title);
  font-weight: var(--font-semibold);
  line-height: var(--leading-normal);
  color: var(--foreground);
  flex: 1;
}

.faq-item.is-open .faq-question {
  color: var(--primary);
  font-weight: 700;
}

.faq-chevron {
  flex-shrink: 0;
  color: var(--muted);
  transition: transform 0.25s ease, color 0.2s ease;
}

.faq-item.is-open .faq-chevron {
  transform: rotate(180deg);
  color: var(--primary);
}

.faq-content {
  padding: 0 1.5rem 1.35rem;
  border-top: 1px solid color-mix(in srgb, var(--border) 60%, transparent);
}

.faq-answer {
  font-family: var(--font-sans);
  font-size: var(--text-body-sm);
  line-height: var(--leading-relaxed);
  color: var(--muted);
  margin-top: 0.85rem;
}

@media (max-width: 640px) {
  .faq-trigger {
    padding: 1rem 1.15rem;
    gap: 0.85rem;
  }

  .faq-content {
    padding: 0 1.15rem 1.15rem;
  }
}
</style>

