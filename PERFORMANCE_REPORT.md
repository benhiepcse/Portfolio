# Báo cáo hiệu năng · Portfolio Lê Võ Nghĩa Hiệp

Ngày đo: 12/12/2026 · Bản đo: production build (`npm run build -- --base=/Portfolio/`) chạy qua `vite preview` tại `http://localhost:4173/Portfolio/`.

> **Phân biệt số liệu:** mọi con số trong các bảng dưới đây đều **đo thật** bằng công cụ ghi rõ ở cột "Nguồn".
> Những chỗ là **ước lượng / suy luận** được ghi rõ là "ước lượng".
> Lighthouse là median của 3 lượt cho mỗi cấu hình. Các phép đo runtime chạy trong Chrome headless, nơi WebGL
> dùng **SwiftShader (render bằng CPU)**, nên chi phí WebGL/shader ở đây **cao hơn nhiều** so với máy có GPU thật.

---

## 1. Vấn đề hiệu năng ban đầu

| # | Vấn đề | Bằng chứng (đo) |
|---|---|---|
| P1 | Tác vụ dài ~3,3 s lúc tải trang trên mobile (CPU chậm 4×) | Lighthouse mobile: long task 3 276 ms, TBT 3 174 ms |
| P2 | Nội dung chỉ hiện sau khi JavaScript chạy xong (SPA rỗng) | Lighthouse mobile: FCP 3,2 s, LCP 6,1 s |
| P3 | Ảnh quá nặng: PNG 1,8 MB, 485 KB… | Lighthouse: tổng tải 2,8–3,0 MB; "modern image formats" tiết kiệm ước tính 1 971 KiB |
| P4 | CSS chặn render 101 KB (41,6 KB gzip) | Vite build output; Lighthouse "render-blocking" 1 350 ms (ước tính của Lighthouse) |
| P5 | Font 131 KB `latin-ext` bị tải dù trang chỉ cần Latin + tiếng Việt | Network: `inter-latin-ext-opsz-normal.woff2` 131 KB |
| P6 | Trang "bận" liên tục kể cả khi đứng yên | CDP: 245 ms task/giây (desktop), 661 ms/giây (mobile 4×); 60 layout/giây khi không làm gì |
| P7 | Cuộn giật trên mobile | 50,2 FPS trung bình, 37 khung > 33 ms |

## 2. Nguyên nhân gốc

| # | Nguyên nhân |
|---|---|
| P1 | ElectricLogo dò hình logo (distance transform trên lưới 560×560 + blur) **đồng bộ trên main thread** ngay khi tải; đồng thời biên dịch 2 shader WebGL lớn (ElectricLogo, WebThreads) trong lúc trang đang khởi động. |
| P2 | `index.html` chỉ có `<div id="root"></div>`; chữ hiện khi React render xong bundle 398 KB. |
| P3 | Ảnh dự án và chân dung dùng PNG/WebP gốc kích thước 1 900–2 300 px, không có `srcset`. |
| P4 | Vite **nhúng font Geist Mono dạng base64** (8 file nhỏ < 4 KB) vào CSS; CSS Fontsource khai báo cả cyrillic/greek. |
| P5 | Dải `unicode-range` của `latin-ext` trùng với chữ Việt (ĩ, ũ…), trình duyệt tải luôn file latin-ext. |
| P6 | (a) Lớp "spotlight" dùng `mask-image` toàn màn hình, đổi biến CSS mỗi lần di chuột → vẽ lại cả viewport. (b) Sàn lưới animate `background-position` → repaint mỗi khung. (c) Header, thẻ hero, khung Contact dùng `backdrop-filter: blur()` đè lên canvas đang chạy → blur lại mỗi khung. (d) Lớp grain dùng `mix-blend-mode: overlay` trên canvas động. (e) `shadowBlur` cho đầu tia sáng mỗi khung. (f) ElectricLogo chạy vòng rAF vô hạn ở header kể cả khi không nhìn thấy hero; WebThreads vẫn gọi rAF khi ở ngoài màn hình. |
| P7 | Tổng hợp P6 + DPR 2 cho shader WebThreads toàn hero. |

## 3. Skill và công cụ đã dùng

- **Agent Skills được yêu cầu** (GSAP Skills, Vercel React Best Practices, threejs-performance, smooth-scroll-engineering…): **không có skill nào trong số này được cài** trong môi trường; tôi làm theo tài liệu chính thức của GSAP (ScrollTrigger, `gsap.context`, `ScrollTrigger.batch`), Lenis (tích hợp với `gsap.ticker`) và hướng dẫn web.dev (LCP, CLS, render-blocking).
- **Đo đạc thật:** Lighthouse 12 (Node API, desktop + mobile, 3 lượt), Playwright 1.66 + Chrome DevTools Protocol (Performance metrics, CPU profiler, CPU throttling 4×, Long Tasks / LCP / CLS observers, `performance.memory`), Vite build output (kích thước bundle), ffmpeg (nén ảnh).
- **Kiểm tra hồi quy:** Vitest + Testing Library (15 test), 5 bộ Playwright (tổng 162 kiểm tra).
- Không dùng: React Profiler (không cài React DevTools trong headless), Bundle Analyzer (dùng bảng kích thước chunk của Vite thay thế), đo INP thực địa (cần người dùng thật; dùng TBT làm chỉ số thay thế trong lab).

## 4. File đã sửa / tạo

**Mới**
- `scripts/build.mjs`: build client và prerender HTML vào `dist/index.html`, inline CSS chính
- `src/entry-server.tsx`: entry prerender (`renderToString`)
- `src/fonts.css`: chỉ khai báo font subset latin + vietnamese
- `src/motion/motionSystem.ts`: GSAP ScrollTrigger + Lenis, nạp lazy
- `src/motion/scroll.ts`: API cuộn dùng chung (Lenis hoặc native)
- `src/components/HeroBackdrop.tsx`: hoãn WebThreads, DPR thích ứng
- `src/components/ResponsivePicture.tsx`: `<picture>` AVIF/WebP + `srcset`
- `public/portrait-{480,800}.{avif,webp}`, `public/projects/*-{800,1600}.{avif,webp}`
- `PERFORMANCE_REPORT.md`

**Sửa**
- `package.json`, `package-lock.json`: thêm `gsap`, `lenis`; lệnh build mới
- `vite.config.ts`: không inline font
- `index.html`: ẩn bản prerender tiếng Anh với khách đã chọn tiếng Việt
- `.gitignore`: bỏ qua `dist-ssr/`
- `src/main.tsx`: render lên HTML prerender
- `src/App.tsx`: nạp motion system sau khi idle, dùng HeroBackdrop
- `src/index.css`: bỏ blur/blend tốn kém, CSS Lenis, tạm dừng animation ngoài màn hình
- `src/components/GridBeamBackground.{tsx,css}`: viết lại vòng vẽ
- `src/components/WebThreads.{tsx,css}`: link shader bất đồng bộ, dừng loop khi ẩn, fade-in
- `src/components/ElectricLogo.tsx`: dò hình khi idle, `raster`, `paused`
- `src/components/BrandMark.tsx`: lazy, chỉ chạy khi cần
- `src/components/motion.ts`: `onIdle`, `useAfterIdle`, `qualityTier`
- `src/components/SiteHeader.tsx`: scroll spy gộp theo khung hình, tích hợp Lenis
- `src/components/Skills3D.tsx`: tilt theo rAF
- `src/components/Portrait.tsx`, `ProjectArtifact.tsx`: ảnh responsive
- `src/data/portfolio.ts`: đường dẫn ảnh mới + trường `responsive`
- `docs/content-guide/projects.md`: lệnh tạo ảnh AVIF/WebP

## 5. Dependency

| Thêm | Phiên bản | Lý do | Cách nạp |
|---|---|---|---|
| `gsap` | ^3.15.1 | ScrollTrigger cho hiệu ứng hiện section, ticker chung | Lazy (chunk `motionSystem`, sau idle) |
| `lenis` | ^1.3.30 | Cuộn mượt trên desktop | Lazy (cùng chunk) |

Không gỡ dependency nào. `@fontsource-variable/inter` và `@fontsource/geist-mono` vẫn dùng làm nguồn file font (chỉ bỏ CSS của chúng). Lighthouse/Playwright chỉ cài trong thư mục tạm, **không** vào `package.json`.

## 6. Cải tiến kiến trúc chuyển động

- **Một ticker duy nhất:** Lenis chạy trong `gsap.ticker` (`autoRaf: false`), `lenis.on('scroll', ScrollTrigger.update)`, `lagSmoothing(0)` nên không có hai vòng rAF tranh nhau.
- **Hiện section khi cuộn:** `ScrollTrigger.batch` (một lần), `opacity` + `y` 28 px, `expo.out` 0,8 s, stagger 80 ms. Ease khớp đường cong CSS `cubic-bezier(.16,1,.3,1)` của site. Chỉ áp cho khối nằm dưới màn hình lúc khởi tạo (không làm nội dung đang thấy bị chớp), bỏ khối lồng nhau, `clearProps` sau khi xong để không xung đột với hover/tilt.
- **Dùng `opacity`, không dùng `visibility`**, để bàn phím vẫn Tab tới nội dung chưa hiện; focus vào khối ẩn sẽ hiện ngay.
- **Lenis chỉ bật với chuột (`pointer: fine`)**, cảm ứng giữ cuộn gốc. Link `#section` cuộn qua Lenis với offset header tính tại thời điểm bấm (sửa lỗi lệch vị trí khi dùng `offset` của Lenis). Menu full-screen gọi `lenis.stop()/start()`.
- **Dọn dẹp:** `gsap.context().revert()`, hủy Lenis, gỡ ticker / listener / IntersectionObserver khi unmount.
- **Giảm chuyển động:** không Lenis, không reveal, không tia sáng; nội dung hiển thị ngay.
- **Hiệu ứng đơn giản vẫn dùng CSS** (hover, nút, toggle, sheet Settings) vì đã đủ và rẻ hơn.
- **Tạm dừng khi không thấy:** CSS float của thẻ Skills tạm dừng khi section ngoài màn hình; animation của công tắc ngày–đêm dừng khi sheet Settings đóng; WebThreads/ElectricLogo/tia sáng dừng khi tab ẩn hoặc ra khỏi màn hình.

## 7. Cải tiến tải trang

- **Prerender HTML lúc build:** chữ, ảnh chân dung và bố cục có ngay trong `index.html` (49 KB HTML, 24 KB gzip), React render lại tại chỗ. Khách đã chọn tiếng Việt: bản tiếng Anh được ẩn tới khi React render (không nháy ngôn ngữ). Hero không chạy lại hiệu ứng xuất hiện khi React thay DOM.
- **Inline CSS chính** vào HTML (bỏ một request chặn render).
- **CSS:** 101,6 KB → 60,2 KB (41,6 → 13,7 KB gzip) nhờ không nhúng font base64 và chỉ khai báo subset cần thiết.
- **Font:** chỉ latin + vietnamese, không còn tải `latin-ext` 131 KB.
- **Ảnh:** AVIF + WebP, `srcset`/`sizes` 480/800 (chân dung) và 800/1600 (dự án); chân dung `fetchpriority="high"`, ảnh dự án lazy. Ví dụ `student-service.png` 1 812 KB → 27 KB AVIF (800 w).
- **Tách code:** `ogl` + ElectricLogo (72 KB), WebThreads (17 KB), GSAP + Lenis (142 KB) là chunk riêng, nạp sau `requestIdleCallback`. JS ban đầu 397,7 → 314,4 KB (124,2 → 97,4 KB gzip).
- Không có màn hình loading giả hay delay nhân tạo; hiệu ứng trang trí xuất hiện ngay khi trình duyệt rảnh.

## 8. Cải tiến React

- Không còn cập nhật state theo từng khung: tilt thẻ Skills ghi CSS variable trong một `requestAnimationFrame` (đọc rect một lần mỗi khung, không layout thrash); scroll spy của header đo tối đa một lần mỗi khung.
- WebThreads không còn remount (biên dịch lại shader) mỗi lần đổi theme: `key={theme}` đã bỏ, theme truyền qua settings ref.
- Hiệu ứng lazy gói trong `Suspense`; hook `useAfterIdle` / `onIdle` thay cho các `useEffect` khởi tạo ngay.
- **Không** thêm `memo/useMemo/useCallback` đại trà. App chỉ re-render khi đổi theme/ngôn ngữ/toast (sự kiện hiếm), không cần tối ưu thêm.

## 9. Tối ưu WebGL / GPU (dự án dùng `ogl` và WebGL2 thuần, **không dùng Three.js/R3F**)

| Hạng mục | Thay đổi |
|---|---|
| Độ phân giải thích ứng | WebThreads: DPR tối đa 1,5 (high) / 1,25 (mid) / 1 (low); nền tia sáng: DPR 1,5 / 1 |
| Biên dịch shader | WebThreads dùng `KHR_parallel_shader_compile`: link nền, thăm dò mỗi khung thay vì chặn main thread |
| CPU khi khởi tạo | ElectricLogo dò hình ở lưới 160 px thay vì 560 px (chi phí ~12× nhỏ hơn, ước lượng theo diện tích), chạy khi idle |
| Render theo nhu cầu | ElectricLogo dừng khi hero ra khỏi màn hình (tiếp tục khi rê chuột vào logo); WebThreads và tia sáng dừng hẳn vòng rAF khi ẩn |
| Thiết bị yếu / cảm ứng | Logo tĩnh (không biên dịch shader ~0,7 s trên CPU mobile 4×, đo bằng CPU profiler); 5 sợi thay vì 6; ít tia sáng hơn |
| Canvas 2D | Bỏ `shadowBlur` mỗi khung, dùng sprite phát sáng vẽ sẵn; spotlight vẽ trên cùng canvas |
| Fallback | Không có WebGL2 → nền gradient tĩnh + logo tĩnh (đã kiểm tra với Chrome tắt WebGL) |

## 10. Bảng so sánh trước / sau (đo thật)

### Lighthouse 12 (median 3 lượt, cùng máy, cùng cấu hình)

| Chỉ số | Desktop trước | Desktop sau | Mobile trước | Mobile sau |
|---|---|---|---|---|
| Performance score | 68 | **87** | 39 | **82** |
| FCP | 691 ms | 489 ms | 3 239 ms | 2 743 ms |
| LCP | 1 322 ms | **694 ms** | 6 111 ms | **3 549 ms** |
| TBT | 714 ms | 294 ms | 3 174 ms | **219 ms** |
| CLS | 0 | 0,01 | 0 | 0 |
| Speed Index | 1 610 ms | 1 355 ms | 4 828 ms | 3 266 ms |
| Tổng tải | 3 049 KB | **423 KB** | 2 829 KB | **395 KB** |
| Main-thread work | 2 749 ms | 1 624 ms | 10 645 ms | 3 378 ms |
| JS bootup | 1 966 ms | 1 027 ms | 7 697 ms | 694 ms |

### Runtime (Playwright + CDP, Chrome headless / SwiftShader)

| Chỉ số | Desktop trước | Desktop sau | Mobile 4× CPU trước | Mobile 4× CPU sau |
|---|---|---|---|---|
| LCP (observer) | 2 044 ms | 1 244 ms | 1 036 ms¹ | 1 152 ms |
| Long tasks khi tải (tổng) | 2 067 ms | 1 708 ms | 1 676 ms | 834 ms |
| Dữ liệu tải (trang đầu) | 1 059 KB | 367 KB | 573 KB | 358 KB |
| Main thread khi đứng yên | 245 ms/s | 161 ms/s | 661 ms/s | 564 ms/s |
| Layout khi đứng yên (5 s) | 300 | **0** | 301 | **0** |
| FPS khi cuộn hết trang | 56,8 | 58,3 | 50,2 | 51,5 |
| Khung > 33 ms khi cuộn | 6 | 3 | 37 | 13–28² |
| Heap JS sau 10 lần đổi theme | 7 → 8,5 MB | 5 → 6,5 MB | 7 → 8,5 MB | 4,2 → 5,7 MB |

¹ Trước khi tối ưu, LCP mobile bị tính là lớp `div.grain` (ảnh nền SVG), không phải nội dung thật.
² Hai lượt đo sau tối ưu cho 13 và 28: phép đo FPS headless dao động lớn do render WebGL bằng CPU.

### Kích thước bundle (Vite build)

| Tài nguyên | Trước | Sau |
|---|---|---|
| JS ban đầu | 397,7 KB (124,2 KB gz) | 314,4 KB (97,4 KB gz) |
| JS lazy | – | motionSystem 141,6 KB (52,8 gz) · ElectricLogo 72,3 KB (23,1 gz) · WebThreads 16,9 KB (6,8 gz) |
| CSS chặn render | 101,6 KB (41,6 KB gz), file riêng | 60,2 KB (13,7 KB gz), inline |

## 11. Kết quả kiểm tra desktop / mobile

- `npm run typecheck`: đạt. `npm test`: **15/15** đạt. `npm run build -- --base=/Portfolio/`: thành công.
- Playwright trên bản production:
  - Toàn site: **66/66** đạt (asset dưới `/Portfolio/`, anchor với Lenis, theme và ngôn ngữ lưu sau reload, bàn phím, menu mobile full-screen, không tràn ngang 390/768/1440, không lỗi console, reduced motion, không WebGL).
  - Bảng Settings: **48/48** (chuột, chạm, bàn phím, reduced motion).
  - Copy email: **13/13**.
  - Tính năng: **29/29** (nền tia sáng chạy, spotlight canvas theo con trỏ, tilt Skills cả mobile, màu Contact, Certificates, icon thẳng hàng).
  - Ảnh tĩnh / khung: **6/6**.
- Ảnh chụp sau tối ưu xác nhận giao diện giữ nguyên (hero, sợi sáng, chân dung, các section, khung Contact).

## 12. Điểm nghẽn còn lại và giới hạn

1. **Chưa đạt mục tiêu 95 desktop / 90 mobile.** Mobile LCP 3,5 s (> 2,5 s). Thành phần chính là "render delay" của đoạn giới thiệu trong mô phỏng 4G chậm + CPU 4×. Desktop TBT 294 ms (> 200 ms) đến từ việc biên dịch shader ElectricLogo (`ogl` link đồng bộ, không dùng được `KHR_parallel_shader_compile`) và khởi tạo WebGL sau idle.
2. **Môi trường đo không có GPU:** Chrome headless dùng SwiftShader nên chi phí WebGL bị phóng đại. Mức 60 FPS ổn định trên máy có GPU **chưa được xác minh** (cần đo bằng Chrome DevTools trên máy thật).
3. **INP chưa đo thực địa;** chỉ có TBT (lab). Không có dữ liệu người dùng thật.
4. **CLS 0,01** (dưới ngưỡng 0,1) xuất hiện do React thay thế HTML prerender.
5. Chunk GSAP + Lenis 52,8 KB gzip nạp sau idle; không ảnh hưởng LCP nhưng vẫn tốn băng thông.
6. Mobile (4× CPU) vẫn bận ~560 ms/giây khi đứng ở hero vì shader WebThreads render toàn hero mỗi khung (trên CPU).

## 13. Đề xuất tiếp theo

1. **WebThreads trên mobile:** giảm tần suất (30 fps) hoặc render ở 0,75× rồi upscale; hoặc dùng ảnh/video loop nhẹ thay cho shader trên thiết bị `low`.
2. **ElectricLogo:** bake trước trường khoảng cách (distance field) thành PNG/JSON lúc build để bỏ hẳn bước dò hình; viết lại phần tạo Program để link song song.
3. **Font:** subset Inter chỉ các glyph dùng thật và `preload` file chính để rút ngắn FCP.
4. **Tailwind:** project gần như không dùng utility class; có thể bỏ `@import "tailwindcss"` và giữ một reset nhỏ (≈ −3 KB CSS).
5. **Đo trên thiết bị thật:** Chrome DevTools Performance trên laptop có GPU và một điện thoại Android tầm trung; thêm `web-vitals` để thu INP/LCP thực địa (ví dụ gửi về Plausible/Umami).
6. **Ảnh tương lai:** luôn tạo AVIF/WebP theo `docs/content-guide/projects.md`.

---

## 14. Bổ sung (12/12/2026): Intro 3D

**Kịch bản (~4 s, có nút "Skip intro", Esc hoặc bấm để bỏ qua):** một hạt sáng (CSS, hiện ngay khi trang tải) →
nở thành mạng neural trên 3 quỹ đạo nghiêng và một lớp cầu bên trong (Three.js) → vẽ nét rồi tô kín logo LH →
tên hiện từng ký tự, kèm dòng tagline → camera lao qua mạng, lớp phủ mờ dần → header, thẻ hero, ảnh chân dung và
nút Settings xuất hiện so le.

**Quy tắc chạy:**
- Chỉ chạy **một lần mỗi phiên trình duyệt** (`sessionStorage`).
- Không chạy khi bật giảm chuyển động, hoặc khi mở trang bằng link `#section`.
- Trang thật (HTML prerender) đã có sẵn bên dưới lớp phủ; trong lúc intro chạy, nội dung phía sau được đặt `inert` và focus nằm ở nút "Skip intro".
- Nếu JavaScript không chạy, lớp phủ tự ẩn sau 9 s.

**Hiệu năng:**
- Three.js tải lazy (chunk `introScene`, 525 KB, 131 KB gzip) **chỉ khi intro chạy trên máy đủ mạnh**.
- Vị trí các nút tính trên GPU bằng shader, GSAP chỉ tween vài uniform.
- Shader được biên dịch trước (`renderer.compile`) trong lúc hạt sáng CSS đang hiển thị.
- Khi intro kết thúc: geometry, material và renderer được dispose, context bị hủy (`forceContextLoss`), canvas bị gỡ khỏi DOM.
- Máy yếu và màn hình cảm ứng nhỏ (tier `low`) chạy **bản nhẹ bằng CSS**: 3 vòng quỹ đạo chỉ animate `transform`, không tải Three.js.

### Đo thật: lượt truy cập đầu (có intro) so với không có intro (Lighthouse, median 3 lượt)

| Chỉ số | Desktop không intro | Desktop có intro | Mobile không intro | Mobile có intro (bản nhẹ) | Mobile có intro (Three.js, đã bỏ) |
|---|---|---|---|---|---|
| Score | 87 | 70 | 82 | **69** | 54 |
| LCP | 694 ms | 1 098 ms | 3 549 ms | 3 515 ms | 4 966 ms |
| TBT | 294 ms | 715 ms | 219 ms | 680 ms | 1 375 ms |
| Tổng tải | 423 KB | 556 KB | 395 KB | 399 KB | 527 KB |

- **Lượt quay lại trong cùng phiên** không chạy intro và không tải Three.js. Số đo runtime giống bản không intro: desktop LCP 1 236 ms, 371 KB, 58,1 FPS khi cuộn; mobile 4× CPU LCP 1 504 ms, 362 KB.
- **Nhịp khung trong lúc intro** (headless): desktop 35,4 FPS trung bình nhưng p95 17,4 ms, chỉ 4 khung > 33 ms (các khung chậm rơi vào lúc tải và biên dịch Three.js); mobile bản nhẹ 52,2 FPS, p95 17,2 ms.
- **Lighthouse luôn đo lượt đầu**, nên điểm "có intro" là chi phí thực tế mà khách mới phải chịu. TBT desktop phần lớn là chi phí parse Three.js và biên dịch shader trên SwiftShader; trên GPU thật sẽ thấp hơn (**ước lượng**, chưa đo).
- **npm audit:** dependency production 0 lỗ hổng. 3 cảnh báo thuộc `vitest` (`tinypool`, `@vitest/mocker`), chỉ dùng khi phát triển; muốn sửa cần nâng vitest 5 (breaking change), chưa làm.

### 14.1 Tối ưu tốc độ intro (12/12/2026)

**Thay đổi**
- **Intro là một entry riêng** (`src/intro/boot.ts`, 1,6 KB gzip, chạy trước bundle chính). Markup lớp phủ nằm tĩnh trong `index.html` nên hạt sáng hiện cùng khung hình đầu. Intro không còn chờ React (trước đây là component React, chỉ chạy sau khi bundle 99 KB tải, parse và render xong).
- **Desktop (GSAP + Three.js):**
  - Timeline chạy ngay; các uniform là object thường được GSAP tween, rồi chép vào cảnh 3D khi cảnh tải xong.
  - Shader biên dịch bằng `renderer.compileAsync` (KHR_parallel_shader_compile).
  - Timeline giữ ở hạt sáng tối đa 0,9 s chờ cảnh sẵn sàng, để luôn thấy đoạn mạng nở ra.
  - Canvas fade-in thay vì hiện đột ngột.
- **Mobile và máy yếu:**
  - Toàn bộ chuỗi chạy bằng **CSS keyframes** (transform/opacity) bắt đầu từ khung hình đầu và chạy trên compositor, kể cả khi main thread đang bận tải JavaScript hay render React. Không tải GSAP, không tải Three.js.
  - Bản nào được chọn là do script inline quyết định trước lần vẽ đầu tiên.
- **Hiệu ứng vào hero chuyển sang CSS cho cả hai bản:** hero được giấu bằng class, và chỉ bắt đầu animation sau khi React đã render xong, để phần tử không bị thay giữa chừng.
- **Trong lúc intro:** React render bằng `startTransition` (có nhường khung hình); WebThreads, ElectricLogo, tia sáng nền và hệ thống GSAP/Lenis chỉ khởi tạo **sau khi intro kết thúc** (`whenIntroDone`).
- **Timeline rút gọn** từ ~4,3 s xuống ~2,9 s.

**Đo thật** (`intro-bench`: median 3 lượt truy cập đầu, Chrome headless; mobile = viewport 390 px, CPU chậm 4×)

| Chỉ số | Desktop trước | Desktop sau | Mobile trước | Mobile sau |
|---|---|---|---|---|
| Lúc animation bắt đầu | 0,60 s | 0,51 s | 3,05 s | **ngay khung hình đầu** (CSS) |
| Intro kết thúc | 4,88 s | **3,48 s** | 7,41 s | **3,81 s** |
| Khung > 33 ms (đo bằng rAF) | 6 | 4 | 21 | 13 |
| Khung chậm nhất (rAF) | 150 ms | 150 ms | 933 ms | 616 ms |
| Long task trong lúc intro | 524 ms | 346 ms | 2 893 ms | 2 557 ms |

- **FPS đo bằng rAF trên mobile thấp (14,6) không phản ánh animation:** rAF chạy trên main thread đang bận React, còn bản nhẹ chạy trên compositor.
- **Khung hình compositor thực sự đẩy ra màn hình** (CDP screencast, lượt cuối): mobile ~36,5–39,5 khung/giây, p95 17–33 ms; desktop ~37 khung/giây, p95 17 ms. Khoảng trống lớn nhất (~1 s) rơi vào lúc trang vừa bắt đầu tải.

**Lighthouse lượt truy cập đầu (có intro), median 3 lượt**

| | Trước tối ưu intro | Sau |
|---|---|---|
| Desktop | 70 (TBT 715 ms) | **76–78** (TBT 423–464 ms) |
| Mobile | 69 (TBT 680 ms) | 61–64 (TBT 1 454–1 786 ms) |

**Điểm chưa giải quyết:**
- TBT mobile trên Lighthouse **tăng**. Phần lớn là một tác vụ "Unattributable" ~1,7 s lúc ~1 s, cộng chi phí style/layout khi đổi class trên `<html>`.
- Mình đã thử bỏ `startTransition` (TBT tệ hơn: 1 909 ms) và bỏ bóng mờ của vòng quỹ đạo (không đổi), nhưng chưa xác định được nguyên nhân cụ thể.
- Trải nghiệm thực tế (intro bắt đầu ngay, ngắn hơn một nửa, chạy trên compositor) tốt hơn, nhưng điểm lab mobile lượt đầu thấp hơn bản cũ khoảng 5–8 điểm.
