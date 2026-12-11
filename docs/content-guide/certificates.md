# Thêm chứng chỉ (Certificates)

Chứng chỉ hiển thị ở section **Certificates** trên trang chính (`#certificates`).
Dữ liệu nằm trong `src/data/portfolio.ts`, mảng `certificates`. Trong mảng có sẵn **một mục mẫu**
(Machine Learning Specialization, `sample: true`): mục mẫu không hiển thị trên web, chỉ để làm khuôn.

## 1. Bạn cần cung cấp gì (lấy từ Coursera)

| Thông tin | Lấy ở đâu trên Coursera | Bắt buộc |
|---|---|---|
| Tên chứng chỉ (đúng như trên chứng chỉ) | Trang chứng chỉ / Accomplishments | Có |
| Loại: Specialization, Course, Professional Certificate | Ghi trên chứng chỉ | Có |
| Đơn vị cấp (ví dụ *DeepLearning.AI & Stanford University*) | Logo / dòng "offered by" | Có |
| Giảng viên (ví dụ *Andrew Ng*) | Trang khóa học | Không |
| Tháng/năm hoàn thành | Ngày trên chứng chỉ | Có |
| **Link xác minh công khai** | Accomplishments → chọn chứng chỉ → **Share** → copy link | Có |
| Mã chứng chỉ (Credential ID) | Phần cuối của link xác minh | Không |
| Ảnh hoặc PDF chứng chỉ | Nút **Download** trên trang chứng chỉ | Không (nên có) |
| Danh sách khóa con (nếu là Specialization / Professional) | Trang Specialization | Có nếu là Specialization |
| 4–8 kỹ năng chính | Mục "Skills you'll gain" | Có |
| Thuộc lĩnh vực nào trong Skills | Chọn: `ml`, `dl`, `cv`, `vlm`, `nlp`, `robot`, `lang`, `frameworks`, `tools` | Có |

Link xác minh có dạng:
- Specialization: `https://www.coursera.org/account/accomplishments/specialization/<ID>`
- Khóa lẻ: `https://www.coursera.org/account/accomplishments/verify/<ID>`

Gửi tên tiếng Anh là đủ; tên tiếng Việt sẽ được dịch.

## 2. Cách thêm (hướng dẫn cho Codex / Claude)

1. Mở `src/data/portfolio.ts`, tìm `export const certificates`.
2. Sao chép khối mẫu `ml-specialization`, dán **lên trên** khối mẫu.
3. Xóa dòng `sample: true` ở bản sao, đổi `id` (chữ thường, gạch nối, không trùng).
4. Điền đúng dữ liệu thật: `title` (en + vi), `platform`, `issuer`, `instructor`, `type`,
   `date` (`YYYY-MM`), `credentialId`, `credentialUrl`, `track`, `skills`, `courses`.
5. Nếu có ảnh: lưu vào `public/certificates/<id>.png` (rộng ~1600px, PNG/JPG/WebP) và đặt
   `image: 'certificates/<id>.png'`. Nếu có PDF, chụp trang đầu thành PNG.
6. Giữ nguyên khối mẫu `sample: true` để lần sau dùng tiếp.
7. Không bịa link, ngày hay mã chứng chỉ. Thiếu thông tin thì bỏ trường tùy chọn đó.
8. Chạy kiểm tra: `npm run typecheck`, `npm test`, `npm run build -- --base=/Portfolio/`
   (trong Git Bash trên Windows: `MSYS_NO_PATHCONV=1 npm run build -- --base=/Portfolio/`).

## 3. Ví dụ đã điền (mục mẫu có sẵn trong code)

```ts
{
  id: 'ml-specialization',
  title: { en: 'Machine Learning Specialization', vi: 'Chuyên ngành Machine Learning' },
  platform: 'Coursera',
  issuer: 'DeepLearning.AI & Stanford University',
  instructor: 'Andrew Ng',
  type: 'specialization',
  date: '2027-03',                       // tháng hoàn thành thật
  credentialId: 'ABCD1234EFGH',           // từ link xác minh
  credentialUrl: 'https://www.coursera.org/account/accomplishments/specialization/ABCD1234EFGH',
  image: 'certificates/ml-specialization.png',
  track: 'ml',
  skills: ['Supervised learning', 'Linear & logistic regression', 'Neural networks', 'Decision trees',
           'Clustering', 'Anomaly detection', 'Recommender systems', 'Reinforcement learning'],
  courses: [
    'Supervised Machine Learning: Regression and Classification',
    'Advanced Learning Algorithms',
    'Unsupervised Learning, Recommenders, Reinforcement Learning',
  ],
},
```
