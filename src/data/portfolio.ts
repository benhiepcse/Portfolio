export type Locale = 'en' | 'vi';
export type LocalizedText = Record<Locale, string>;

export type Project = {
  id: string; title: string; category: LocalizedText; featured: boolean;
  stack: readonly string[]; problem: LocalizedText; contribution: LocalizedText;
  outcome: LocalizedText; href: string; visual: 'schedule' | 'mobility' | 'embedded';
};

export const profile = { name: 'Lê Võ Nghĩa Hiệp', location: 'Ho Chi Minh City, Vietnam', email: 'work.levonghiahiep@gmail.com', github: 'https://github.com/benhiepcse' };

export const projects: readonly Project[] = [
  {
    id: 'iap', title: 'Invigilation Allocation Problem', featured: true, visual: 'schedule',
    category: { en: 'Constraint optimization', vi: 'Tối ưu ràng buộc' },
    stack: ['Python', 'Z3', 'PuLP', 'SAT', 'ILP', 'Streamlit'],
    problem: { en: 'Schedule 73 invigilators across 65 examination sessions while respecting availability, fairness, and session constraints.', vi: 'Phân công 73 giám thị cho 65 ca thi đồng thời đáp ứng lịch rảnh, tính công bằng và ràng buộc ca thi.' },
    contribution: { en: 'Developed the constraint-based optimizer and finite automata used to validate candidate schedules.', vi: 'Phát triển bộ tối ưu dựa trên ràng buộc và finite automata để kiểm tra các lịch ứng viên.' },
    outcome: { en: 'A working scheduling system that checks feasibility and workload fairness.', vi: 'Một hệ thống lập lịch hoạt động được, có thể kiểm tra tính khả thi và độ công bằng khối lượng công việc.' },
    href: 'https://github.com/thongvoisme/CO2011-261-CC-2353150',
  },
  {
    id: 'mobility', title: 'Smart E-Mobility Hub', featured: true, visual: 'mobility',
    category: { en: 'Full-stack system', vi: 'Hệ thống full-stack' },
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB'],
    problem: { en: 'Coordinate electric-vehicle reservations, parking, charging, and resource allocation in one platform.', vi: 'Điều phối đặt xe điện, bãi đỗ, sạc và phân bổ tài nguyên trên một nền tảng.' },
    contribution: { en: 'Designed and implemented Student and Operator workspaces, interactive flows, and operational dashboards.', vi: 'Thiết kế và triển khai không gian làm việc cho Sinh viên và Điều hành, các luồng tương tác và dashboard vận hành.' },
    outcome: { en: 'A working team platform supporting daily operations, redistribution, and what-if planning.', vi: 'Một nền tảng nhóm hoạt động được, hỗ trợ vận hành hàng ngày, tái phân bổ và lập kế hoạch what-if.' },
    href: 'https://github.com/waanney/Software_Engineer_HK261',
  },
  {
    id: 'traffic', title: 'Embedded Traffic Light Controller', featured: true, visual: 'embedded',
    category: { en: 'Embedded system', vi: 'Hệ thống nhúng' },
    stack: ['C', 'STM32F103RB', 'STM32 HAL', 'GPIO', 'I2C', 'FSM'],
    problem: { en: 'Coordinate periodic and one-shot traffic-control tasks without blocking time-critical behavior.', vi: 'Điều phối tác vụ điều khiển giao thông định kỳ và one-shot mà không chặn hành vi quan trọng về thời gian.' },
    contribution: { en: 'Built a cooperative scheduler, software timers, modular firmware interfaces, and finite-state control modes.', vi: 'Xây dựng cooperative scheduler, software timer, interface firmware mô-đun và các chế độ điều khiển finite-state.' },
    outcome: { en: 'O(1) task updates with sensing, manual control, timing adjustment, and LCD output.', vi: 'Cập nhật tác vụ O(1), tích hợp cảm biến, điều khiển thủ công, chỉnh thời gian và hiển thị LCD.' },
    href: 'https://github.com/benhiepcse/CO3009-Traffic-Light',
  },
];

export const capabilityGroups = [
  { label: { en: 'Core direction', vi: 'Hướng chuyên môn' }, note: { en: 'The work I am deliberately building toward', vi: 'Lĩnh vực tôi đang chủ động phát triển' }, items: ['Deep Learning', 'Computer Vision', 'Vision-Language Models'] },
  { label: { en: 'Applied engineering', vi: 'Kỹ thuật đã áp dụng' }, note: { en: 'Demonstrated across the projects above', vi: 'Được thể hiện qua các dự án phía trên' }, items: ['Python', 'C / C++', 'TypeScript', 'Optimization', 'Embedded systems', 'Full-stack development'] },
  { label: { en: 'Developing toolkit', vi: 'Bộ công cụ đang phát triển' }, note: { en: 'Studied and used while preparing future vision projects', vi: 'Đã học và sử dụng khi chuẩn bị các dự án thị giác tiếp theo' }, items: ['PyTorch', 'OpenCV', 'Hugging Face', 'YOLO', 'Transformers', 'Visual grounding'] },
] as const;

export const copy = {
  en: {
    navLabel: 'Primary',
    nav: ['Projects', 'Focus', 'Education', 'Contact'], availability: 'Open to AI Engineer internship opportunities', kicker: 'Computer Engineering · HCMUT',
    headline: 'From models to systems that can see, reason, and run', intro: 'I am building toward deep learning, computer vision, and vision-language systems through a foundation in optimization, software, and embedded engineering.',
    projectsCta: 'Explore projects', cvCta: 'Download CV', sceneLabel: 'Interactive 3D perception field', sceneHint: 'Move your pointer to inspect depth',
    facts: ['Focus', 'Based in', 'Education'], selectedSystems: 'Selected systems', capabilityMap: 'Capability map', academicFoundation: 'Academic foundation', footerAvailability: 'Available for internship',
    projects: 'Project archive', projectsLead: 'Every project stays in the archive. The strongest work can be featured without erasing the systems that built the foundation.',
    problem: 'Problem', contribution: 'My contribution', outcome: 'Verified outcome', source: 'View source', focus: 'Direction and evidence',
    focusLead: 'A clear distinction between where I am going, what I have applied, and what I am currently developing.', education: 'Education', degree: 'B.E. in Computer Engineering', standing: 'Junior · Expected Oct 2028',
    scholarship: 'Academic Encouragement Scholarship', semesters: 'Type 3 · Semesters 242 and 243', contact: 'Let’s discuss practical vision systems',
    contactLead: 'I am looking for an internship where I can contribute engineering fundamentals while growing in deep learning, computer vision, and VLMs.', back: 'Back to top', switchLabel: 'Switch to Vietnamese', skip: 'Skip to main content',
  },
  vi: {
    navLabel: 'Điều hướng chính',
    nav: ['Dự án', 'Định hướng', 'Học vấn', 'Liên hệ'], availability: 'Sẵn sàng cho cơ hội thực tập AI Engineer', kicker: 'Kỹ thuật Máy tính · HCMUT',
    headline: 'Từ mô hình đến hệ thống có thể nhìn, suy luận và vận hành', intro: 'Tôi đang phát triển theo hướng deep learning, computer vision và vision-language model trên nền tảng tối ưu hóa, phần mềm và kỹ thuật hệ thống nhúng.',
    projectsCta: 'Xem dự án', cvCta: 'Tải CV', sceneLabel: 'Không gian perception 3D tương tác', sceneHint: 'Di chuyển con trỏ để quan sát chiều sâu',
    facts: ['Định hướng', 'Địa điểm', 'Học vấn'], selectedSystems: 'Hệ thống tiêu biểu', capabilityMap: 'Bản đồ năng lực', academicFoundation: 'Nền tảng học thuật', footerAvailability: 'Sẵn sàng thực tập',
    projects: 'Kho dự án', projectsLead: 'Mọi dự án đều được lưu lại. Những dự án mạnh nhất có thể được làm nổi bật mà không xóa đi các hệ thống đã tạo nên nền tảng.',
    problem: 'Bài toán', contribution: 'Đóng góp của tôi', outcome: 'Kết quả đã xác minh', source: 'Xem mã nguồn', focus: 'Định hướng và bằng chứng',
    focusLead: 'Phân biệt rõ nơi tôi muốn tiến tới, những gì đã áp dụng và bộ công cụ đang phát triển.', education: 'Học vấn', degree: 'Kỹ sư Kỹ thuật Máy tính', standing: 'Sinh viên năm ba · Dự kiến 10/2028',
    scholarship: 'Học bổng Khuyến khích Học tập', semesters: 'Loại 3 · Học kỳ 242 và 243', contact: 'Cùng trao đổi về hệ thống thị giác thực tế',
    contactLead: 'Tôi đang tìm một vị trí thực tập nơi có thể đóng góp nền tảng kỹ thuật và phát triển sâu hơn về deep learning, computer vision và VLM.', back: 'Lên đầu trang', switchLabel: 'Switch to English', skip: 'Bỏ qua đến nội dung chính',
  },
} as const;
