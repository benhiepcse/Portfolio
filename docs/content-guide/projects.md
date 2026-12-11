# Thêm dự án (Personal / Team-work Projects)

Dự án hiển thị ở section **Projects**, chia hai nhóm: **Personal projects** (`kind: 'personal'`) và
**Team-work projects** (`kind: 'team'`). Dữ liệu nằm trong `src/data/portfolio.ts`, mảng `projects`.
Cuối mảng có sẵn **một mục mẫu Personal project** (`webcam-detection`, `sample: true`): mục mẫu không
hiển thị trên web, chỉ để làm khuôn.

## 1. Bạn cần cung cấp gì

| Thông tin | Ghi chú | Bắt buộc |
|---|---|---|
| Tên dự án | Ngắn, rõ | Có |
| Loại | Cá nhân hay nhóm (nếu nhóm: bạn làm phần nào) | Có |
| Thời gian | Ví dụ `Jan 2027 – Feb 2027` | Không |
| Lĩnh vực | Ví dụ Computer vision, NLP, Full-stack… | Có |
| Bài toán | 1–2 câu: dự án giải quyết vấn đề gì | Có |
| Phần việc của bạn | Bạn trực tiếp làm gì | Có |
| Cách tiếp cận | Mô hình, kỹ thuật, kiến trúc chính | Có |
| Kết quả | **Chỉ số thật đã đo** (accuracy, mAP, FPS, số người dùng…) hoặc mô tả kết quả trung thực | Có |
| Công nghệ | 4–8 công cụ / thư viện | Có |
| Link GitHub | Repo công khai | Nên có |
| Link demo / video | Nếu có | Không |
| Ảnh minh họa | Ảnh chụp màn hình hoặc ảnh thật, tỉ lệ ~16:10, rộng ≥ 1600px, kèm 1 câu chú thích | Nên có |

Viết bằng tiếng Việt hoặc tiếng Anh đều được; bản còn lại sẽ được dịch.

## 2. Cách thêm (hướng dẫn cho Codex / Claude)

1. Mở `src/data/portfolio.ts`, tìm khối `TEMPLATE · Personal project` trong `projects`.
2. Sao chép khối đó, dán **lên trên** khối mẫu (dự án mới nằm trước).
3. Xóa `sample: true` ở bản sao; đổi `id` (chữ thường, gạch nối, không trùng).
4. Điền: `title`, `kind` (`'personal'` hoặc `'team'`), `team` (en/vi: "Personal project" / "Team project"),
   `period`, `category`, `stack`, `problem`, `contribution`, `approach`, `outcome`, `href`, `demo`.
   Mọi trường dạng `{ en, vi }` phải có đủ hai ngôn ngữ.
5. Ảnh: lưu vào `public/projects/<id>.png` (hoặc `.jpg`), đặt
   `image: { src: 'projects/<id>.png', width, height, caption: { en, vi } }` với `width`/`height` là kích thước
   thật của ảnh. Không có ảnh thì bỏ hẳn trường `image`: thẻ dự án sẽ tự dàn chữ rộng hết.
   Nên tạo thêm bản nén AVIF/WebP (nhẹ hơn PNG 10–60 lần) rồi đặt
   `responsive: { base: 'projects/<id>', widths: [800, 1600] }` và `src: 'projects/<id>-1600.webp'`:
   ```bash
   for w in 800 1600; do
     ffmpeg -i public/projects/<id>.png -vf "scale=$w:-2:flags=lanczos" -c:v libwebp -quality 80 public/projects/<id>-$w.webp
     ffmpeg -i public/projects/<id>.png -vf "scale=$w:-2:flags=lanczos,format=yuv420p" -c:v libaom-av1 -still-picture 1 -crf 32 public/projects/<id>-$w.avif
   done
   ```
   `width`/`height` lúc đó là kích thước của bản 1600px.
6. Không có demo thì bỏ `demo`; không có repo công khai thì bỏ `href`.
7. Không bịa số liệu. `outcome` chỉ ghi kết quả có thật; nếu chưa đo, mô tả bằng lời.
8. Giữ nguyên khối mẫu `sample: true` để lần sau dùng tiếp.
9. Nếu dự án dùng kỹ năng mới, có thể thêm vào `skillGroups` tương ứng.
10. Chạy kiểm tra: `npm run typecheck`, `npm test`, `npm run build -- --base=/Portfolio/`
    (trong Git Bash trên Windows: `MSYS_NO_PATHCONV=1 npm run build -- --base=/Portfolio/`).

## 3. Ví dụ (mục mẫu có sẵn trong code)

```ts
{
  id: 'webcam-detection', title: 'Real-time Webcam Object Detection',
  kind: 'personal', team: { en: 'Personal project', vi: 'Dự án cá nhân' },
  period: 'Jan 2027 – Feb 2027',
  category: { en: 'Computer vision', vi: 'Thị giác máy tính' },
  stack: ['Python', 'PyTorch', 'YOLO', 'OpenCV', 'ONNX Runtime Web'],
  problem: { en: 'Detect and label everyday objects from a laptop webcam in real time.', vi: '…' },
  contribution: { en: 'Built the whole pipeline alone: data preparation, fine-tuning, export and the browser demo.', vi: '…' },
  approach: { en: 'Fine-tuned a small YOLO model, exported it to ONNX and ran it in the browser with ONNX Runtime Web.', vi: '…' },
  outcome: { en: 'mAP@0.5 of 0.71 on the validation set; 24 FPS on an i5 laptop.', vi: '…' }, // số thật
  href: 'https://github.com/benhiepcse/webcam-detection',
  demo: 'https://benhiepcse.github.io/webcam-detection/',
  image: { src: 'projects/webcam-detection.png', width: 1600, height: 1000,
           caption: { en: 'Browser demo detecting objects from the webcam', vi: 'Demo trên trình duyệt phát hiện vật thể từ webcam' } },
},
```
