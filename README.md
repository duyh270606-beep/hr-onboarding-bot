# Trợ lý onboarding (Next.js + Vercel)

Chatbot hỏi đáp cho nhân viên mới. Trả lời dựa trên `data/handbook.md`, gọi OpenAI API (Chat Completions) từ một serverless function (`app/api/chat/route.js`). Khóa API chỉ nằm ở phía máy chủ.

## Chạy thử trên máy

```bash
npm install
cp .env.example .env.local   # rồi điền OPENAI_API_KEY
npm run dev                  # mở http://localhost:3000
```

## Đưa lên Vercel

1. Đẩy thư mục này lên một repo GitHub (`.env.local` đã được bỏ qua bởi `.gitignore`).
2. Vào vercel.com, chọn Add New > Project, import repo đó.
3. Ở mục Environment Variables, thêm `OPENAI_API_KEY` (bắt buộc), và tùy chọn `NEXT_PUBLIC_COMPANY_NAME`, `HR_CONTACT`, `OPENAI_MODEL`.
4. Bấm Deploy. Vercel cấp cho bạn một link công khai dạng `https://ten-du-an.vercel.app`.

## Thay nội dung

- Sổ tay: sửa `data/handbook.md` (nên chia mục có tiêu đề rõ ràng, số liệu cụ thể). Deploy lại để cập nhật.
- Hướng dẫn cho bot: sửa hàm `instructions()` trong `app/api/chat/route.js`.
- Tên công ty và email HR: đổi qua biến môi trường.

## Lưu ý quan trọng (nên đưa vào báo cáo)

- **Chi phí và lạm dụng:** link công khai nghĩa là ai cũng gọi được API bằng khóa của bạn. Hãy đặt hạn mức chi tiêu (spend limit) trong trang quản lý của OpenAI (Billing > Limits). Giới hạn 15 yêu cầu/phút/IP trong code chỉ là bảo vệ cơ bản vì bộ nhớ không chia sẻ giữa các instance serverless; muốn chặt hơn, dùng Vercel Firewall hoặc Upstash Redis.
- **Bảo mật dữ liệu:** vì ai cũng truy cập được, chỉ đưa thông tin chung vào sổ tay, không đưa lương cá nhân hay bí mật kinh doanh. Triển khai thật nên thêm đăng nhập bằng email công ty.
- **Không lưu lịch sử:** hội thoại chỉ nằm trên trình duyệt người dùng, ứng dụng không lưu vào cơ sở dữ liệu.
