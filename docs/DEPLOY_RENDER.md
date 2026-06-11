# Deploy New Dawn Real Shop Pro lên Render

1. Tạo GitHub repo và upload toàn bộ project này.
2. Render → New → Blueprint → chọn repo.
3. Render tự tạo Web Service + PostgreSQL từ `render.yaml`.
4. Vào Environment điền `PUBLIC_URL`, `PAYOS_CLIENT_ID`, `PAYOS_API_KEY`, `PAYOS_CHECKSUM_KEY`.
5. Ban đầu để `ENABLE_RCON=false` để test thanh toán trước.
6. Test `/api/health`, đăng ký, đăng nhập, tạo QR PayOS.
7. PayOS webhook: `https://domain-cua-ong/api/payos-webhook`.
8. Khi mọi thứ ổn mới bật `ENABLE_RCON=true`.
