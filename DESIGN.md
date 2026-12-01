---
name: DinoBot Discord
description: All-in-one Discord Companion Bot & Web Showcase Design System
colors:
  primary: "#10b981"
  primary-hover: "#059669"
  primary-glow: "#34d399"
  secondary: "#5865f2"
  secondary-hover: "#4752c4"
  neutral-bg: "#1e212b"
  neutral-surface: "#262a36"
  neutral-surface-subtle: "#2f3444"
  banner-green-start: "#064e3b"
  banner-green-mid: "#047857"
  cta-band-green: "#059669"
  neutral-border: "rgba(255, 255, 255, 0.08)"
  neutral-border-solid: "#2b3040"
  text-primary: "#ffffff"
  text-secondary: "#cbd5e1"
  text-muted: "#94a3b8"
  accent-teal: "#14b8a6"
  accent-cyan: "#06b6d4"
typography:
  display:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 900
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.35
  body:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  caption:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    letterSpacing: "0.05em"
rounded:
  sm: "6px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#020617"
    rounded: "{rounded.full}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-secondary:
    backgroundColor: "{colors.secondary}"
    textColor: "#ffffff"
    rounded: "{rounded.full}"
    padding: "12px 24px"
  card-elevated:
    backgroundColor: "{colors.neutral-surface}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.xl}"
    padding: "24px"
---

# Design System

<!-- impeccable:design-schema 1 -->

## Overview

Hệ thống thiết kế của **DinoBot Discord** được xây dựng dựa trên sự giao thoa giữa không khí Gaming hiện đại (Discord / Steam Ecosystem) và sự tinh gọn, tốc độ của một công cụ quản trị server. Thiết kế tôn vinh tính năng thực tế, loại bỏ sự rườm rà (anti-slop) và tối ưu hóa trải nghiệm đọc lệnh cũng như tương tác chỉ với 1 thao tác.

## Colors

Bảng màu mang phong cách **Emerald Banner + MEE6 Dark Gray Body**:
- **Banner & CTA Band (Xanh Emerald)**: Hero Banner sử dụng dải chuyển sắc xanh Emerald (`#064e3b` → `#047857` → `#0d4b3e`) đổ mượt xuống nền xám `#1e212b`; Dải CTA ngay trên Footer sử dụng nền xanh Emerald nổi bật (`#047857` → `#059669` → `#0d9488`).
- **Canvas Nền Xám (`#1e212b`)**: Nền xám charcoal kiểu MEE6 ở phần thân trang, tách bạch với banner xanh ở hai đầu trên/dưới.
- **Bề Mặt Container (`#262a36`)**: Nền card nổi bật nhẹ so với nền xám `#1e212b`, kết hợp viền mờ `rgba(255, 255, 255, 0.08)`.
- **Dino Emerald Accent (`#10b981`)**: Màu xanh ngọc đại diện cho linh vật DinoBot.
- **Discord Blurple (`#5865F2`)**: Màu thứ cấp đồng bộ với nền tảng Discord.
- **Text Hierarchy**: Text chính `#ffffff`, text phụ `#cbd5e1`, text ghi chú / thời gian `#94a3b8` luôn đảm bảo tỷ lệ tương phản WCAG AA ≥ 4.5:1.

## Typography

- **Phông chữ chủ đạo**: `Plus Jakarta Sans`, với các biến thể sans-serif hình học mang lại cảm giác sắc nét, hiện đại.
- **Cấu hình OpenType**: Sử dụng `font-feature-settings: "cv02", "cv03", "cv04", "cv11", "tnum"` để các con số thống kê (34 lệnh, 24/7 uptime) hiển thị dạng tabular numerals, không làm lệch hàng.
- **Tỷ lệ thị giác**:
  - Display / Hero Headline: 48px – 72px (`font-black`, leading chặt `1.12`).
  - Section Title: 32px – 48px (`font-extrabold`).
  - Card Title: 18px – 22px (`font-bold`).
  - Body Text: 15px – 16px (`font-normal`, line-height `1.6`, measure 60–75ch).

## Layout

- **Nhịp điệu không gian**: Áp dụng quy tắc khoảng cách không đối xứng có chủ đích. Khoảng cách phía trên tiêu đề luôn lớn hơn phía dưới tiêu đề.
- **Container chuẩn**: Tối đa `max-w-7xl` (1280px), padding ngang `px-4 sm:px-6 lg:px-8`.
- **Breakpoints**:
  - `Mobile` (< 640px): 1 cột, touch targets ≥ 44×44px, padding ngang cân bằng.
  - `Tablet` (640px – 1023px): 2 hoặc 4 cột cho stats, navigation bar chuyển sang thanh gập mobile tiện lợi.
  - `Desktop` (≥ 1024px): Bố cục đa cột đối xứng, menu ngang thông thoáng.

## Elevation & Depth

- **Không dùng zero-offset halo bóng bẩy**: Bóng đổ luôn có góc lệch tự nhiên và độ mờ mềm mại (`0 20px 40px rgba(0, 0, 0, 0.45)`).
- **Viền tinh tế (Micro-borders)**: Đường viền mờ 1px bán trong suốt `rgba(255, 255, 255, 0.08)` hoặc viền điểm nhấn `rgba(16, 185, 129, 0.25)` khi hover.
- **Glow hiệu năng cao**: Tận dụng radial gradient khuếch tán diện rộng với opacity thấp (6% – 13%) phía dưới nền thay vì lạm dụng `box-shadow` dày đặc gây tụt FPS.

## Shapes

- **Bán kính góc bo (Border Radius)**:
  - Nút bấm và badge trạng thái: `rounded-full` (dạng pill button năng động).
  - Thẻ tính năng & Container: `rounded-2xl` (16px) hoặc `rounded-3xl` (24px) tạo cảm giác thân thiện, mềm mại.
  - Code blocks & Input: `rounded-xl` (12px).

## Components

- **Pill Action Buttons**: Nút bấm màu Emerald (`#10b981`), Teal hoặc Slate với chữ in hoa đậm (`font-black`), hover có bước chuyển scale 1.05 nhẹ nhàng (150ms) và bóng đổ cùng tông.
- **Interactive Command Showcase**: Bảng tra cứu lệnh với các tab phân loại (Tất cả, Âm nhạc, Quản trị, Mini-game, Tiện ích), ô tìm kiếm tức thì và preview chi tiết tham số lệnh.
- **Discord Mock Terminal**: Khung giả lập giao diện chat Discord chân thực, minh họa cách người dùng gõ lệnh và bot phản hồi tin nhắn nhúng (Embeds).
- **Timeline Minimalist (Versions)**: Dòng thời gian lịch sử phiên bản phẳng, tối giản, hiển thị ngày phát hành cùng dòng với version badge, không sử dụng icon rườm rà.

## Do's and Don'ts

### Do's:
- Sử dụng icon SVG từ thư viện Lucide React đồng bộ stroke 2px.
- Đảm bảo mọi phần tử bấm được đều có `cursor-pointer` và trạng thái `:focus-visible` viền sáng 2px.
- Bật `tabular-nums` cho các số liệu thống kê.
- Tôn trọng thuộc tính `prefers-reduced-motion` của người dùng.

### Don'ts:
- Không sử dụng emoji trần làm icon giao diện chính.
- Không đặt kicker / eyebrow chữ nhỏ vô nghĩa phía trên tiêu đề chính.
- Không dùng gradient chữ sặc sỡ trên các đoạn văn bản dài gây khó đọc.
- Không để xảy ra thanh cuộn ngang (horizontal scrollbar) ở màn hình 375px.
