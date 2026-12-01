# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Chủ server Discord, quản trị viên cộng đồng gaming, và các thành viên Discord cần một bot toàn diện, trực quan, dễ thiết lập để nghe nhạc, giải trí và quản lý máy chủ mà không phải cài đặt hàng loạt bot rời rạc.

## Product Purpose

Cung cấp giải pháp bot Discord tích hợp sẵn **34 Slash Commands (`/`)** thuộc 5 module thực tế: Âm nhạc (Music), Quản trị & Tự động hóa (Moderation), Trò chơi & Sự kiện (Fun), Tiện ích (Utility), và Lệnh hệ thống (Slash). Đi kèm website **DinoBot Web** (`dinobotvn.vercel.app`) giúp người dùng xem tính năng, tra cứu cú pháp lệnh, xem lịch sử phiên bản và mời bot vào server chỉ với 1 cú click.

## Positioning

100% miễn phí và minh bạch, không đặt paywall hạn chế tính năng nghe nhạc hoặc quản trị. Điều khiển trực tiếp 100% qua Discord Slash Commands (`/`) mà không cần đăng nhập hay cấu hình web dashboard rườm rà.

## Operating Context

- **Môi trường Discord**: Bot hoạt động 24/7 trên Discord server, phản hồi hoàn toàn bằng **Slash Commands (`/`)** và tương tác qua **Buttons / Embeds** trong text channels và voice channels.
- **Môi trường Web Companion**: Người dùng truy cập website từ Desktop, Tablet, hoặc Mobile để trải nghiệm mô phỏng Discord tương tác, tra cứu cú pháp 34 lệnh, xem FAQ, theo dõi lịch sử phiên bản (`/versions`), và mời bot vào server.

## Capabilities and Constraints

- **Bot Runtime (`bot/`)**:
  - Discord.js v14 chạy trên Node.js (hỗ trợ Node.js v18 trở lên), tích hợp Express keep-alive server.
  - **34 lệnh thực thi thực tế**:
    - *Music (7 lệnh)*: `/play`, `/pause`, `/resume`, `/skip`, `/stop`, `/queue`, `/list` (hỗ trợ YouTube, Spotify, SoundCloud, Zing MP3, Apple Music, NhacCuaTui và link audio trực tiếp).
    - *Moderation (14 lệnh)*: `/ban`, `/unban`, `/kick`, `/mute`, `/unmute`, `/warn`, `/clear`, `/lock`, `/unlock`, `/slowmode`, `/addrole`, `/nickname`, `/settempvoice` (tự động tạo & xóa phòng Voice tạm), `/setwelcome` (tự động chào mừng thành viên mới).
    - *Fun (5 lệnh)*: `/baobuakeo`, `/blackjack` (nút Rút bài & Dằn), `/giveaway` (nút Tham gia & Danh sách), `/roll`, `/random`.
    - *Utility (6 lệnh)*: `/avatar`, `/help`, `/poll`, `/remindme`, `/serverinfo`, `/userinfo`.
    - *Slash (2 lệnh)*: `/ping`, `/say`.
  - Global deployment (`deploy-commands.js`) hỗ trợ đăng ký lệnh Slash trên Discord API.
- **Web App (`web/`)**:
  - Xây dựng bằng React 19, Vite và Tailwind CSS v4.
  - Bộ icon đồng bộ Lucide React, hiệu ứng Framer Motion.
  - Đầy đủ responsive trên Mobile, Tablet và Desktop.
  - Các trang độc lập: Home (`/`), Tính Năng (`/features`), Lệnh Bot (`/commands`), Hỏi Đáp (`/faq`), và Phiên Bản (`/versions`).
- **Ràng buộc kỹ thuật**:
  - Không thu phí người dùng.
  - Không có hệ thống web dashboard cấu hình bot, không có lệnh prefix (`!`).
  - Tuân thủ chính sách Developer Terms of Service và Privacy của Discord API.

## Brand Commitments

- **Tên thương hiệu**: DinoBot Discord (DinoBot).
- **Linh vật**: Chú khủng long Dino xanh thân thiện.
- **Bảng màu chủ đạo**:
  - Hero Banner & CTA Band: Dải chuyển sắc xanh Emerald (`#064e3b` → `#047857` → `#059669`).
  - Canvas nền thân trang: Xám charcoal MEE6 (`#1e212b`), bề mặt card `#262a36` với viền mờ `rgba(255, 255, 255, 0.08)`.
  - Màu điểm nhấn chính (Emerald Accent): `#10b981`.
  - Màu điểm nhấn phụ (Discord Blurple): `#5865F2`.
- **Giọng điệu (Voice & Tone)**: Trực diện, trung thực, súc tích, không phóng đại hay liệt kê tính năng không tồn tại.

## Evidence on Hand

- Toàn bộ source code Bot (`bot/src/`) với 34 Slash Commands thực tế đang hoạt động.
- Website hoàn chỉnh (`web/src/`) triển khai trên Vercel tại `dinobotvn.vercel.app`.
- Tài liệu phiên bản và changelog đồng nhất giữa `README.md`, `web/src/data/botData.js` và `package.json`.
- Asset hình ảnh linh vật tại `web/public/logo.png`.

## Product Principles

1. **Zero Barrier to Entry**: Thiết lập bot vào server trong vài giây; mọi lệnh đều sử dụng Discord Slash Commands (`/help`) trực quan, không cần web dashboard.
2. **True Free & No Paywalls**: Miễn phí 100% cho toàn bộ tính năng phát nhạc, quản trị và mini games.
3. **Honest Documentation**: Chỉ mô tả đúng 34 lệnh và tính năng thực sự có trong mã nguồn.
4. **Cohesive Craft**: Giao diện web gọn gàng, sạch sẽ và nhất quán với trải nghiệm thực tế trên Discord.

## Accessibility & Inclusion

- Tương phản màu sắc văn bản đạt tiêu chuẩn WCAG AA (≥ 4.5:1) trên nền tối.
- Kích thước vùng bấm tương tác (touch target) tối thiểu ≥ 44×44px cho các nút CTA chính.
- Tất cả các nút bấm và liên kết có trạng thái focus bàn phím rõ ràng (`focus-visible`).
- Tuân thủ tùy chọn giảm chuyển động của hệ điều hành (`prefers-reduced-motion`).
