# 03. Prompt Chuẩn: Rà Soát Lỗi, Sửa Bug & Refactor Mã Nguồn

> **Mục đích**: Dùng prompt này khi phát sinh bug, layout bị vỡ trên mobile/desktop, logic tính toán sai, hoặc khi một file bị phình to cần được tách lớp theo đúng chuẩn nghiệp vụ.

---

## 🤖 Phần AI Bắt Buộc Phải Tuân Thủ (AI System Rules)

Khi nhận yêu cầu fix bug hoặc refactor:
1. **Tìm đúng nguyên nhân gốc rễ (Root Cause)**:
   - Nếu là bug logic $\rightarrow$ kiểm tra Composable (`use*.js`) hoặc Service (`*.service.js`).
   - Nếu là bug hiển thị $\rightarrow$ kiểm tra Component Vue và CSS Scoped tương ứng.
   - Không được sửa bừa bằng cách ghi đè CSS `!important` hay hardcode mã màu hex trực tiếp.
2. **Nguyên tắc Refactor**:
   - Giữ nguyên giao diện mắt người dùng nhìn thấy (Pixel-perfect), chỉ dọn dẹp cấu trúc code bên trong.
   - Nếu một component vượt quá 200 dòng, xem xét bóc tách thành các component con nhỏ hơn hoặc chuyển logic tính toán vào Composable.
   - Giữ nguyên các prop và emit để không làm hỏng các chỗ đang gọi nó.
3. **Kiểm tra sau khi sửa**:
   - Đảm bảo lệnh `npm run build` không phát sinh lỗi hoặc cảnh báo.
   - Thử nghiệm trên cả 2 chế độ Sáng và Tối (Light & Dark mode).

---

## 📋 Mẫu Prompt Dành Cho Bạn (Copy & Dán)

```markdown
Hãy đọc file docs/prompts/03-fix-bug-refactor.md và kiểm tra / xử lý vấn đề sau:

1. Vấn đề đang gặp phải: [Mô tả chi tiết lỗi hoặc hiện tượng]
   - Ví dụ: "Khi bấm tìm kiếm thì bảng đơn hàng không cập nhật", HOẶC "Modal bị tràn ra ngoài màn hình trên thiết bị di động".
2. File nghi ngờ hoặc liên quan: [Ví dụ: src/features/orders/components/OrderTable.vue]
3. Yêu cầu xử lý:
   - Phân tích nguyên nhân lỗi.
   - Đưa ra giải pháp sửa triệt để, không dùng mẹo tạm bợ.
   - Tuân thủ quy tắc CSS thuần và kiến trúc Feature-based sẵn có.
   - Đảm bảo lệnh build npm run build thành công sau khi sửa.
```

