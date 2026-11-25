# 02. Prompt Chuẩn: Tạo UI Component Nguyên Tử Mới

> **Mục đích**: Dùng prompt này khi bạn muốn tạo một component giao diện tái sử dụng dùng chung cho toàn bộ dự án (ví dụ: `AppDropdown`, `AppTabs`, `AppSwitch`, `AppTooltip`, `AppAvatar`...).

---

## 🤖 Phần AI Bắt Buộc Phải Tuân Thủ (AI System Rules)

1. **Vị trí lưu trữ**: Component mới bắt buộc phải nằm trong thư mục:
   `src/components/ui/App<TênComponent>.vue`
2. **Khai báo Export**: Bắt buộc export component mới trong `src/components/ui/index.js` để thuận tiện import từ bất kỳ đâu.
3. **Quy chuẩn Component**:
   - Sử dụng Vue 3 `<script setup>`.
   - Khai báo đầy đủ `defineProps`, `defineEmits` có kiểu dữ liệu và giá trị `default`.
   - Sử dụng `v-model` chuẩn (nếu là form control) với event `update:modelValue`.
   - Hỗ trợ các thuộc tính kích thước (`size: 'sm' | 'md' | 'lg'`), trạng thái (`disabled`, `loading`).
4. **Quy chuẩn CSS**:
   - 100% HTML & CSS thuần trong thẻ `<style scoped>`.
   - Sử dụng các biến từ `tokens.css`: `--border`, `--surface`, `--primary`, `--radius-md`...
   - Phải có trạng thái `:focus-visible` phục vụ accessibility (khả năng tiếp cận qua phím tab).
   - Tương thích tốt trên cả hai theme Sáng (`data-theme="light"`) và Tối (`.force-dark`).

---

## 📋 Mẫu Prompt Dành Cho Bạn (Copy & Dán)

```markdown
Hãy đọc file docs/prompts/02-tao-component-ui.md và tạo giúp tôi UI component theo thông tin sau:

1. Tên Component: [Ví dụ: AppSwitch.vue (Công tắc gạt bật/tắt)]
2. Chức năng chính: [Bật/tắt trạng thái Boolean qua v-model]
3. Các Props cần có:
   - modelValue (Boolean)
   - label (String - nhãn hiển thị cạnh công tắc)
   - size ('sm' | 'md' | 'lg')
   - disabled (Boolean)
4. Sự kiện phát ra: [update:modelValue, change]
5. Yêu cầu styling:
   - Viết Scoped CSS thuần, dùng biến từ tokens.css.
   - Có animation trượt êm ái khi đổi trạng thái.
   - Export vào src/components/ui/index.js.
```

