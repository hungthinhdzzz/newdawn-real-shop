# New Dawn Real Shop Pro

Bản này được làm lại từ HTML gốc của ông và giữ nguyên giao diện/các hiệu ứng cũ trong `public/index.html`.

## Có gì mới
- Tài khoản thật: đăng ký / đăng nhập.
- PostgreSQL lưu user và đơn hàng.
- Mật khẩu mã hóa bằng bcryptjs.
- JWT login token.
- Giỏ hàng cũ vẫn giữ, checkout được chuyển sang thanh toán thật.
- PayOS tạo QR chuyển khoản ngân hàng.
- Webhook PayOS xác nhận đơn đã thanh toán.
- Tự trao rank/coin/key qua Minecraft RCON.
- Lịch sử đơn hàng trong tài khoản.
- Một service duy nhất: frontend + backend chạy chung.

## Deploy Render
Build Command: `npm install`
Start Command: `npm start`

Webhook PayOS: `https://domain-cua-ong/api/payos-webhook`

## Sửa sản phẩm / lệnh trao
Mở `server/products.js`. `{player}` sẽ tự thay bằng tên Minecraft người mua đã đăng ký.
