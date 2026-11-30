# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Chủ server Discord, quản trị viên cộng đồng gaming, và các thành viên Discord cần một bot toàn diện, trực quan, dễ thiết lập để giải trí và quản lý máy chủ mà không phải cài đặt hàng loạt bot rời rạc.

## Product Purpose

Cung cấp giải pháp bot Discord tất-cả-trong-một (All-in-one Discord Companion) tích hợp sẵn 34 lệnh thuộc 5 module chính: Âm nhạc (Music), Quản trị (Moderation), Trò chơi & Giải trí (Fun), Tiện ích hệ thống (Utility), và Slash Commands đồng bộ. Đi kèm ứng dụng web hiện đại giúp người dùng dễ dàng tra cứu tính năng, xem changelog và mời bot vào server chỉ với 1 cú click.

## Positioning

100% miễn phí và minh bạch, không đặt paywall hạn chế các tính năng cao cấp (nghe nhạc chất lượng cao, lọc âm, audit logs moderation đầy đủ). Khởi động siêu nhẹ, độ trễ thấp và sở hữu web showcase tra cứu lệnh tương tác thời gian thực vượt trội so với các bot Discord thương mại phức tạp khác.

## Operating Context

- **Môi trường Discord**: Bot hoạt động 24/7 trên Discord server, phản hồi các lệnh text prefix (`!`) và Slash commands (`/`), tương tác trong text channels và voice channels.
- **Môi trường Web Companion**: Người dùng truy cập website từ Desktop, Tablet, hoặc Mobile để tra cứu nhanh cú pháp lệnh, xem chi tiết tham số, theo dõi lịch sử cập nhật phiên bản (Versions), và click nút mời bot có sẵn phân quyền tối ưu.

## Capabilities and Constraints

- **Bot Runtime (`bot/`)**:
  - Discord.js v14 chạy trên Node.js (hỗ trợ Node.js v18 trở lên).
  - 34 lệnh thực thi:
    - *Music (8 lệnh)*: `play`, `skip`, `stop`, `queue`, `pause`, `resume`, `volume`, `nowplaying`.
    - *Moderation (8 lệnh)*: `kick`, `ban`, `unban`, `mute`, `unmute`, `warn`, `clear`, `slowmode`.
    - *Fun (7 lệnh)*: `meme`, `coinflip`, `roll`, `joke`, `8ball`, `rps`, `avatar`.
    - *Utility (6 lệnh)*: `help`, `ping`, `serverinfo`, `userinfo`, `botinfo`, `uptime`.
    - *Slash Commands (5 lệnh)*: `/play`, `/skip`, `/stop`, `/help`, `/ping`.
  - Global deployment (`deploy-commands.js`) hỗ trợ đăng ký lệnh Slash trên toàn bộ guild.
- **Web App (`web/`)**:
  - Xây dựng bằng React 19, Vite và Tailwind CSS v4.
  - Bộ icon đồng bộ Lucide React, hiệu ứng tương tác Framer Motion.
  - Đầy đủ responsive từ Mobile (375px), Tablet (768px - 1024px) đến Desktop (1280px+).
  - Các trang độc lập: Home (Hero, Features, Command Showcase, Stats, CTA), Versions Timeline (`/versions`), và Terms of Service / Privacy.
- **Ràng buộc kỹ thuật**:
  - Không thu phí người dùng.
  - Tuân thủ chính sách Developer Terms of Service và Privacy của Discord API.
  - Tối ưu hóa hiệu năng, không gây memory leak khi phát nhạc voice channel liên tục.

## Brand Commitments

- **Tên thương hiệu**: DinoBot Discord (DinoBot).
- **Linh vật**: Chú khủng long Dino xanh thân thiện, tràn đầy năng lượng nhưng đáng tin cậy.
- **Bảng màu chủ đạo (Gaming Dark Palette)**:
  - Canvas nền: `#171a21` (Steam/Discord Gaming Slate).
  - Bề mặt card/container: `#202430` với viền tinh tế `rgba(255, 255, 255, 0.08)`.
  - Màu điểm nhấn chính (Emerald Accent): `#10b981` (hover `#059669`, viền glow `#34d399`).
  - Màu điểm nhấn phụ (Discord Blurple): `#5865F2`.
- **Giọng điệu (Voice & Tone)**: Trực diện, tự tin, vui tươi của giới gamer, súc tích và không dùng từ ngữ quảng cáo sáo rỗng.

## Evidence on Hand

- Toàn bộ source code Bot (`bot/src/`) với 34 commands đang hoạt động hoàn chỉnh.
- Website hoàn chỉnh (`web/src/`) với trang showcase lệnh sống động, mock terminal tương tác và timeline phiên bản tối giản.
- Tài liệu phiên bản và changelog đồng nhất: `README.md`, `web/src/data/botData.js`, `package.json`.
- Asset hình ảnh linh vật khủng long thực tế tại `web/src/assets/dino.png`.

## Product Principles

1. **Zero Barrier to Entry**: Thiết lập bot vào server trong dưới 10 giây; mọi lệnh đều có cú pháp trực quan, hướng dẫn rõ ràng qua cả lệnh `!help` lẫn giao diện web.
2. **True Free & No Paywalls**: Không khóa tính năng âm nhạc, không giới hạn số lượng bài trong hàng đợi, không bán gói Premium.
3. **Rock-solid Stability**: Đảm bảo bot luôn phản hồi nhanh, xử lý triệt để các lỗi voice connection drop và timeout permissions.
4. **Cohesive Gaming Craft**: Giao diện web và trải nghiệm bot trên Discord cùng chung ngôn ngữ thẩm mỹ, đậm chất game thủ, mượt mà và không thừa thãi.

## Accessibility & Inclusion

- Tương phản màu sắc văn bản đạt tiêu chuẩn WCAG AA (≥ 4.5:1) trên toàn bộ bề mặt nền tối.
- Kích thước vùng bấm tương tác (touch target) trên di động và web luôn ≥ 44×44px.
- Tất cả các nút bấm và liên kết có trạng thái focus bàn phím rõ ràng (`focus-visible:ring-2 focus-visible:ring-emerald-500`).
- Tuân thủ tùy chọn giảm chuyển động của hệ điều hành (`prefers-reduced-motion`).
