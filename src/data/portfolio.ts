// All facts on this page come from the owner's CV (public/resume.pdf, identical to "resume (4).pdf")
// and the existing repository. Do not add metrics, grades or demos that are not supplied by the owner.

export type Locale = 'en' | 'vi';
export type LocalizedText = Record<Locale, string>;

export type Project = {
  id: string;
  title: string;
  category: LocalizedText;
  /** 'personal' = solo project, 'team' = team-work project. */
  kind: 'personal' | 'team';
  team: LocalizedText;
  stack: readonly string[];
  problem: LocalizedText;
  contribution: LocalizedText;
  approach: LocalizedText;
  outcome: LocalizedText;
  /** Source repository (opens in a new tab). */
  href?: string;
  /** Live demo or video link, if any (opens in a new tab). */
  demo?: string;
  /** e.g. 'Mar 2026 – May 2026'. Optional. */
  period?: string;
  /** Screenshot or photo in public/projects/. */
  image?: ProjectImage;
  /** Template entries are kept in the data for reference but never rendered. */
  sample?: boolean;
};

export type ProjectImage = {
  /** Path under public/, e.g. 'projects/my-demo.png' */
  src: string;
  width: number;
  height: number;
  caption: LocalizedText;
  /** Optional CSS crop class suffix (see .crop-* in index.css); default shows the whole image. */
  crop?: 'schedule' | 'mobility' | 'embedded';
  /**
   * Optional responsive variants: files named `<base>-<width>.avif` and `<base>-<width>.webp` in public/.
   * Generate them with the ffmpeg commands in docs/content-guide/projects.md.
   */
  responsive?: ResponsiveImage;
};

export type ResponsiveImage = { base: string; widths: readonly number[] };

export type Portrait = { src: string; width: number; height: number; alt: LocalizedText; responsive?: ResponsiveImage };

export const profile = {
  name: 'Lê Võ Nghĩa Hiệp',
  shortName: 'Hiệp',
  location: { en: 'Ho Chi Minh City, Vietnam', vi: 'TP. Hồ Chí Minh, Việt Nam' } as LocalizedText,
  email: 'work.levonghiahiep@gmail.com',
  phone: '0906 334 777',
  phoneHref: 'tel:+84906334777',
  github: 'https://github.com/benhiepcse',
  linkedin: 'https://www.linkedin.com/in/levonghiahiep/',
  cv: 'resume.pdf',
  /** Owner-supplied portrait (800×800 WebP). The hero crops it to 4:5 around face and shoulders. */
  portrait: {
    src: 'portrait-800.webp', width: 800, height: 800,
    responsive: { base: 'portrait', widths: [480, 800] },
    alt: {
      en: 'Lê Võ Nghĩa Hiệp in a white áo dài, looking to the left in front of a wall of green vines and violet flowers',
      vi: 'Lê Võ Nghĩa Hiệp mặc áo dài trắng, nhìn sang trái, phía sau là bức tường dây leo xanh và hoa tím',
    },
  } as Portrait | undefined,
};

export const projects: readonly Project[] = [
  {
    id: 'iap', title: 'Invigilation Allocation Problem (IAP)',
    image: { src: 'projects/schedule-1600.webp', width: 1600, height: 748, crop: 'schedule', responsive: { base: 'projects/schedule', widths: [800, 1600] }, caption: { en: 'IAP planner interface with schedule checks', vi: 'Giao diện IAP với các bước kiểm tra lịch phân công' } },
    category: { en: 'Constraint optimization', vi: 'Tối ưu ràng buộc' },
    kind: 'team', team: { en: 'Team project', vi: 'Dự án nhóm' },
    stack: ['Python', 'Z3', 'PuLP', 'SAT', 'ILP', 'Finite automata', 'Streamlit'],
    problem: { en: 'Assign 73 invigilators to 65 examination sessions while respecting availability, session rules and a fair workload.', vi: 'Phân công 73 giám thị cho 65 ca thi, đáp ứng lịch rảnh, quy định từng ca và khối lượng công việc công bằng.' },
    contribution: { en: 'Developed the constraint-based optimizer and designed the finite automata that validate candidate schedules.', vi: 'Phát triển bộ tối ưu dựa trên ràng buộc và thiết kế các finite automata để kiểm tra lịch ứng viên.' },
    approach: { en: 'Mathematical modeling with SAT and ILP formulations solved in Z3 and PuLP; automata verify every constraint before a schedule is accepted.', vi: 'Mô hình hóa toán học bằng SAT và ILP, giải với Z3 và PuLP; automata kiểm tra từng ràng buộc trước khi chấp nhận một lịch.' },
    outcome: { en: 'A scheduling system that checks feasibility and workload fairness.', vi: 'Hệ thống lập lịch kiểm tra được tính khả thi và độ công bằng khối lượng công việc.' },
    href: 'https://github.com/thongvoisme/CO2011-261-CC-2353150',
  },
  {
    id: 'mobility', title: 'Smart E-Mobility Hub',
    image: { src: 'projects/student-service-1600.webp', width: 1600, height: 866, crop: 'mobility', responsive: { base: 'projects/student-service', widths: [800, 1600] }, caption: { en: 'Student Service screen from the project report (Figure 7.3)', vi: 'Màn hình Dịch vụ sinh viên trong báo cáo dự án (Hình 7.3)' } },
    category: { en: 'Full-stack platform', vi: 'Nền tảng full-stack' },
    kind: 'team', team: { en: 'Team project', vi: 'Dự án nhóm' },
    stack: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Vite'],
    problem: { en: 'Run electric-vehicle reservations, parking and charging operations from one management platform.', vi: 'Vận hành đặt xe điện, bãi đỗ và trạm sạc trên cùng một nền tảng quản lý.' },
    contribution: { en: 'Designed and implemented the Student and Operator Workspaces, including interactive interfaces and operational dashboards.', vi: 'Thiết kế và xây dựng không gian Sinh viên và Điều hành, gồm giao diện tương tác và dashboard vận hành.' },
    approach: { en: 'React and TypeScript front end on a Node.js, Express.js and MongoDB back end.', vi: 'Front end React và TypeScript trên back end Node.js, Express.js và MongoDB.' },
    outcome: { en: 'The team platform supports vehicle redistribution, resource allocation and what-if simulation.', vi: 'Nền tảng của nhóm hỗ trợ tái phân bổ xe, phân bổ tài nguyên và mô phỏng what-if.' },
    href: 'https://github.com/waanney/Software_Engineer_HK261',
  },
  {
    id: 'traffic', title: 'Embedded Traffic Light Control System',
    image: { src: 'projects/embedded-1600.webp', width: 1600, height: 900, crop: 'embedded', responsive: { base: 'projects/embedded', widths: [800, 1600] }, caption: { en: 'Assembled STM32 traffic-light hardware (Figure 1.1)', vi: 'Phần cứng đèn giao thông STM32 đã lắp ráp (Hình 1.1)' } },
    category: { en: 'Embedded firmware', vi: 'Firmware nhúng' },
    kind: 'team', team: { en: 'Team project', vi: 'Dự án nhóm' },
    stack: ['C', 'STM32F103RB', 'STM32CubeIDE', 'STM32 HAL', 'GPIO', 'I2C', 'FSM'],
    problem: { en: 'Coordinate periodic and one-shot traffic-control tasks without blocking time-critical behaviour.', vi: 'Điều phối tác vụ định kỳ và one-shot cho đèn giao thông mà không chặn các hành vi cần đúng thời gian.' },
    contribution: { en: 'Built a cooperative task scheduler with O(1) update complexity, software timers and modular firmware interfaces.', vi: 'Xây dựng cooperative scheduler với độ phức tạp cập nhật O(1), software timer và các interface firmware mô-đun.' },
    approach: { en: 'Finite state machines drive automatic, manual and timing-adjustment modes on an STM32 board.', vi: 'Các máy trạng thái hữu hạn điều khiển chế độ tự động, thủ công và chỉnh thời gian trên board STM32.' },
    outcome: { en: 'Firmware with environmental sensing and an LCD display alongside the three control modes.', vi: 'Firmware tích hợp cảm biến môi trường và màn hình LCD cùng ba chế độ điều khiển.' },
    href: 'https://github.com/benhiepcse/CO3009-Traffic-Light',
  },
  // ─── TEMPLATE · Personal project ─────────────────────────────────────────────────────────────
  // Not rendered (sample: true). To add a real personal project, copy this block above it,
  // remove `sample`, and fill every field with real information. See docs/content-guide/projects.md.
  {
    sample: true,
    id: 'webcam-detection', title: 'Real-time Webcam Object Detection',
    kind: 'personal', team: { en: 'Personal project', vi: 'Dự án cá nhân' },
    period: 'Jan 2027 – Feb 2027',
    category: { en: 'Computer vision', vi: 'Thị giác máy tính' },
    stack: ['Python', 'PyTorch', 'YOLO', 'OpenCV', 'ONNX Runtime Web'],
    problem: { en: 'Detect and label everyday objects from a laptop webcam in real time.', vi: 'Phát hiện và gắn nhãn đồ vật thường gặp từ webcam laptop theo thời gian thực.' },
    contribution: { en: 'Built the whole pipeline alone: data preparation, fine-tuning, export and the browser demo.', vi: 'Tự xây dựng toàn bộ pipeline: chuẩn bị dữ liệu, fine-tune, xuất mô hình và demo trên trình duyệt.' },
    approach: { en: 'Fine-tuned a small YOLO model, exported it to ONNX and ran it in the browser with ONNX Runtime Web.', vi: 'Fine-tune một mô hình YOLO nhỏ, xuất sang ONNX và chạy trên trình duyệt bằng ONNX Runtime Web.' },
    outcome: { en: 'Only real, measured results go here (e.g. mAP@0.5 on the validation set, FPS on a named laptop).', vi: 'Chỉ ghi kết quả thật đã đo (ví dụ mAP@0.5 trên tập validation, FPS trên laptop cụ thể).' },
    href: 'https://github.com/benhiepcse/<repository-name>',
    demo: 'https://benhiepcse.github.io/<demo-path>/',
    image: { src: 'projects/webcam-detection.png', width: 1600, height: 1000, caption: { en: 'Browser demo detecting objects from the webcam', vi: 'Demo trên trình duyệt phát hiện vật thể từ webcam' } },
  },
];

export type SkillIcon = 'brain' | 'layers' | 'eye' | 'scan' | 'message' | 'bot' | 'code' | 'library' | 'wrench';
export type SkillGroup = { id: string; kind: 'ai' | 'tools'; label: LocalizedText; icon: SkillIcon; hue: number; items: readonly string[] };

/** Skills from the CV. AI fields first, then languages, frameworks and tools. */
export const skillGroups: readonly SkillGroup[] = [
  { id: 'ml', kind: 'ai', label: { en: 'Machine Learning', vi: 'Học máy' }, icon: 'brain', hue: 262, items: ['Supervised learning', 'Unsupervised learning', 'Model evaluation'] },
  { id: 'dl', kind: 'ai', label: { en: 'Deep Learning', vi: 'Học sâu' }, icon: 'layers', hue: 222, items: ['CNNs', 'RNNs', 'LSTMs', 'Transformers', 'Attention', 'Transfer learning', 'Fine-tuning'] },
  { id: 'cv', kind: 'ai', label: { en: 'Computer Vision', vi: 'Thị giác máy tính' }, icon: 'eye', hue: 190, items: ['Object detection', 'Segmentation', 'Tracking', 'Depth/pose estimation'] },
  { id: 'vlm', kind: 'ai', label: { en: 'Vision-Language Models', vi: 'Mô hình thị giác–ngôn ngữ' }, icon: 'scan', hue: 300, items: ['ViT', 'CLIP', 'VQA', 'Visual grounding', 'Multimodal learning'] },
  { id: 'nlp', kind: 'ai', label: { en: 'NLP & LLMs', vi: 'NLP & LLM' }, icon: 'message', hue: 330, items: ['Tokenization', 'Prompt engineering', 'RAG'] },
  { id: 'robot', kind: 'ai', label: { en: 'Robot Perception', vi: 'Nhận thức cho robot' }, icon: 'bot', hue: 150, items: ['Camera calibration', 'Stereo vision', 'RGB-D', '6-DoF pose', 'Visual SLAM'] },
  { id: 'lang', kind: 'tools', label: { en: 'Programming Languages', vi: 'Ngôn ngữ lập trình' }, icon: 'code', hue: 40, items: ['Python', 'C', 'C++', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'Bash'] },
  { id: 'frameworks', kind: 'tools', label: { en: 'Frameworks & Libraries', vi: 'Framework & thư viện' }, icon: 'library', hue: 15, items: ['PyTorch', 'Torchvision', 'OpenCV', 'Hugging Face', 'YOLO', 'Scikit-learn', 'NumPy', 'Pandas', 'Matplotlib'] },
  { id: 'tools', kind: 'tools', label: { en: 'Developer Tools', vi: 'Công cụ phát triển' }, icon: 'wrench', hue: 200, items: ['Git', 'GitHub', 'Linux', 'VS Code'] },
];

export type Certificate = {
  id: string;
  title: LocalizedText;
  /** Learning platform, e.g. 'Coursera', 'edX', 'Udacity'. */
  platform: string;
  /** Organisation(s) that issue the certificate, e.g. 'DeepLearning.AI & Stanford University'. */
  issuer: string;
  instructor?: string;
  type: 'specialization' | 'course' | 'professional' | 'other';
  /** Completion month as 'YYYY-MM'. */
  date: string;
  credentialId?: string;
  /** Public verification link (opens in a new tab). */
  credentialUrl?: string;
  /** Optional image in public/certificates/, e.g. 'certificates/ml-specialization.png' */
  image?: string;
  /** Which skill card it supports: an id from skillGroups (ml, dl, cv, vlm, nlp, robot, lang, frameworks, tools). */
  track: string;
  skills: readonly string[];
  /** For specializations / professional certificates: the courses inside it. */
  courses?: readonly string[];
  /** Template entries are kept in the data for reference but never rendered. */
  sample?: boolean;
};

/**
 * Certificates section on the home page (#certificates).
 * To add one, copy the template below, remove `sample`, and fill in the real details.
 * What to collect from Coursera: see docs/content-guide/certificates.md.
 */
export const certificates: readonly Certificate[] = [
  // ─── TEMPLATE · Coursera specialization ─────────────────────────────────────────────────────
  // Not rendered (sample: true). Replace the date, credential ID and URL with the real ones.
  {
    sample: true,
    id: 'ml-specialization',
    title: { en: 'Machine Learning Specialization', vi: 'Chuyên ngành Machine Learning' },
    platform: 'Coursera',
    issuer: 'DeepLearning.AI & Stanford University',
    instructor: 'Andrew Ng',
    type: 'specialization',
    date: 'YYYY-MM',
    credentialId: 'XXXXXXXXXXXX',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/specialization/XXXXXXXXXXXX',
    image: 'certificates/ml-specialization.png',
    track: 'ml',
    skills: ['Supervised learning', 'Linear & logistic regression', 'Neural networks', 'Decision trees', 'Clustering', 'Anomaly detection', 'Recommender systems', 'Reinforcement learning'],
    courses: [
      'Supervised Machine Learning: Regression and Classification',
      'Advanced Learning Algorithms',
      'Unsupervised Learning, Recommenders, Reinforcement Learning',
    ],
  },
];

export type CourseIcon = 'sigma' | 'function' | 'grid' | 'dice' | 'network' | 'chart' | 'terminal' | 'code' | 'tree' | 'cpu' | 'layers' | 'git' | 'brain'
  | 'atom' | 'flask' | 'beaker' | 'binary' | 'chip' | 'circuit' | 'users';
export type Course = {
  id: string;
  name: LocalizedText;
  icon: CourseIcon;
  status: 'completed' | 'upcoming';
  /** From the owner's HCMUT transcript. Leave undefined until provided. */
  code?: string;
  /** 10-point scale, as printed on the transcript. */
  score?: string;
  /** Letter grade, as printed on the transcript. */
  grade?: string;
};
export type CourseTrack = { id: string; label: LocalizedText; courses: readonly Course[] };

/**
 * Technical courses from the HCMUT transcript (up to semester 2025–2026/3) plus the CV's relevant coursework,
 * grouped into AI Engineer tracks. Political theory, law, physical education, defence education and student
 * activities are left out because they do not map to an AI Engineer skill.
 * Mathematical Modeling, Operating Systems and Software Engineering are in the CV but have no grade on the
 * transcript pages provided, so they stay "Pending".
 */
export const courseTracks: readonly CourseTrack[] = [
  {
    id: 'math', label: { en: 'Math & Science', vi: 'Toán & Khoa học' }, courses: [
      { id: 'calc1', code: 'MT1003', score: '8.1', grade: 'B+', name: { en: 'Calculus 1', vi: 'Giải tích 1' }, icon: 'function', status: 'completed' },
      { id: 'calc2', code: 'MT1005', score: '9.4', grade: 'A', name: { en: 'Calculus 2', vi: 'Giải tích 2' }, icon: 'function', status: 'completed' },
      { id: 'linalg', code: 'MT1007', score: '7.9', grade: 'B', name: { en: 'Linear Algebra', vi: 'Đại số tuyến tính' }, icon: 'grid', status: 'completed' },
      { id: 'prob', code: 'MT2013', score: '9.1', grade: 'A', name: { en: 'Probability and Statistics', vi: 'Xác suất và thống kê' }, icon: 'dice', status: 'completed' },
      { id: 'discrete', code: 'CO1007', score: '6.8', grade: 'C+', name: { en: 'Discrete Structures for Computing', vi: 'Cấu trúc rời rạc cho khoa học máy tính' }, icon: 'network', status: 'completed' },
      { id: 'model', name: { en: 'Mathematical Modeling', vi: 'Mô hình hóa toán học' }, icon: 'chart', status: 'completed' },
      { id: 'phys1', code: 'PH1003', score: '6.6', grade: 'C+', name: { en: 'General Physics 1', vi: 'Vật lý 1' }, icon: 'atom', status: 'completed' },
      { id: 'physlab', code: 'PH1007', score: '9', grade: 'A', name: { en: 'Physics Laboratory', vi: 'Thí nghiệm vật lý' }, icon: 'beaker', status: 'completed' },
      { id: 'chem', code: 'CH1003', score: '9.3', grade: 'A', name: { en: 'General Chemistry', vi: 'Hóa đại cương' }, icon: 'flask', status: 'completed' },
    ],
  },
  {
    id: 'programming', label: { en: 'Programming & Algorithms', vi: 'Lập trình & Giải thuật' }, courses: [
      { id: 'intro', code: 'CO1005', score: '8.8', grade: 'A', name: { en: 'Introduction to Computing', vi: 'Nhập môn điện toán' }, icon: 'terminal', status: 'completed' },
      { id: 'pf', code: 'CO1027', score: '8.2', grade: 'B+', name: { en: 'Programming Fundamentals', vi: 'Kỹ thuật lập trình' }, icon: 'code', status: 'completed' },
      { id: 'dsa', code: 'CO2003', score: '8.2', grade: 'B+', name: { en: 'Data Structures and Algorithms', vi: 'Cấu trúc dữ liệu và giải thuật' }, icon: 'tree', status: 'completed' },
    ],
  },
  {
    id: 'systems', label: { en: 'Computer Systems', vi: 'Hệ thống máy tính' }, courses: [
      { id: 'digital', code: 'CO1023', score: '7.8', grade: 'B', name: { en: 'Digital Systems', vi: 'Hệ thống số' }, icon: 'binary', status: 'completed' },
      { id: 'hdl', code: 'CO1025', score: '8.8', grade: 'A', name: { en: 'Logic Design with HDL', vi: 'Thiết kế luận lý với HDL' }, icon: 'chip', status: 'completed' },
      { id: 'circuits', code: 'CO2103', score: '7.4', grade: 'B', name: { en: 'Electrical and Electronic Circuits', vi: 'Mạch điện - điện tử' }, icon: 'circuit', status: 'completed' },
      { id: 'arch', code: 'CO2007', score: '8.2', grade: 'B+', name: { en: 'Computer Architecture', vi: 'Kiến trúc máy tính' }, icon: 'cpu', status: 'completed' },
      { id: 'os', name: { en: 'Operating Systems', vi: 'Hệ điều hành' }, icon: 'layers', status: 'completed' },
    ],
  },
  {
    id: 'software', label: { en: 'Software Engineering', vi: 'Công nghệ phần mềm' }, courses: [
      { id: 'proskills', code: 'CO2001', score: '10', grade: 'A+', name: { en: 'Professional Skills for Engineers', vi: 'Kỹ năng chuyên nghiệp cho kỹ sư' }, icon: 'users', status: 'completed' },
      { id: 'se', name: { en: 'Software Engineering', vi: 'Công nghệ phần mềm' }, icon: 'git', status: 'completed' },
    ],
  },
  {
    id: 'ai', label: { en: 'AI / ML', vi: 'AI / ML' }, courses: [
      { id: 'ml', name: { en: 'Machine Learning', vi: 'Học máy' }, icon: 'brain', status: 'upcoming' },
    ],
  },
];

export const honors = [
  { semester: '242', title: { en: 'Academic Encouragement Scholarship (Type 3)', vi: 'Học bổng Khuyến khích học tập (Loại 3)' } },
  { semester: '243', title: { en: 'Academic Encouragement Scholarship (Type 3)', vi: 'Học bổng Khuyến khích học tập (Loại 3)' } },
] as const;

export const copy = {
  en: {
    skip: 'Skip to main content',
    navLabel: 'Primary',
    nav: { about: 'About', projects: 'Projects', focus: 'Skills', coursework: 'Coursework', education: 'Education', certificates: 'Certificates', contact: 'Contact' },
    menuOpen: 'Open menu', menuClose: 'Close menu', homeLabel: 'Lê Võ Nghĩa Hiệp — home',
    availability: 'Open to AI engineering internships',
    role: 'Computer Engineering student at HCMUT',
    intro: 'I’m a Computer Engineering student at HCMUT pursuing an AI engineering internship. My team projects span exam scheduling optimization, mobility software, and STM32 firmware. I’m building on that experience to study computer vision, vision-language models, and robot perception.',
    educationLine: 'B.E. in Computer Engineering · HCMUT · Expected October 2028',
    focusLabel: 'Focus areas',
    focusAreas: ['Computer vision', 'Vision-language models', 'Robot perception'],
    primaryCta: 'View projects', cvCta: 'Download CV', github: 'GitHub',
    facts: [
      ['Program', 'B.E. Computer Engineering'],
      ['University', 'HCMUT · Junior'],
      ['Graduation', 'Expected Oct 2028'],
      ['Completed work', '3 team projects'],
    ],
    aboutKicker: 'About', aboutTitle: 'From systems to perception',
    about: [
      'Mathematical modeling taught me to state a problem as constraints before solving it. Building software and firmware taught me that a model is only useful once it runs inside a real system.',
      'My research interest is how a robot connects a language instruction to what its camera sees, and then chooses an action from that understanding.',
    ],
    researchLabel: 'Research question',
    research: 'How does a robot ground “pick up the red cup on the left” in its camera view, then decide what to do?',
    workKicker: 'Projects', workTitle: 'Projects', workLead: 'Personal projects and team-work projects, each with the problem, my part and the approach.',
    personalTitle: 'Personal projects', teamTitle: 'Team-work projects',
    personalEmpty: 'Personal projects are on the way. They will appear here as soon as they are published.',
    problem: 'Problem', contribution: 'My contribution', approach: 'Approach', outcome: 'Result', source: 'Source on GitHub', demo: 'Live demo',
    skillsKicker: 'Skills', skillsTitle: 'Skills', skillsLead: 'AI fields I work in, plus the languages, frameworks and tools I use.',
    aiFields: 'AI fields', toolsTitle: 'Languages, frameworks & tools',
    certKicker: 'Certificates', certTitle: 'Certificates', certLead: 'Courses and certifications I have completed, with links to verify them.',
    certEmpty: 'Certificates will be added here soon.', certEmptyNote: 'Each one will list the issuer, the date and a link to verify it.',
    certView: 'Verify credential', certCourses: 'Courses included', certType: { specialization: 'Specialization', course: 'Course', professional: 'Professional certificate', other: 'Certificate' }, certIssued: 'Issued',
    courseKicker: 'Coursework', courseTitle: 'Courses by AI Engineer track', courseLead: 'Technical courses at HCMUT, grouped by the skill they build, with the score (10-point scale) and letter grade from my transcript.',
    courseTabs: 'Course tracks', completed: 'Completed', upcoming: 'Upcoming', pending: 'Pending', scoreLabel: 'Score and grade',
    eduKicker: 'Education & honors', eduTitle: 'Education',
    university: 'Ho Chi Minh City University of Technology (HCMUT)', degree: 'Bachelor of Engineering in Computer Engineering',
    period: 'Aug 2024 – Oct 2028 (expected)', standing: 'Junior', gpa: 'GPA', courseworkLine: 'Relevant coursework: Linear Algebra, Probability and Statistics, Mathematical Modeling, Data Structures and Algorithms, Computer Architecture, Operating Systems, Software Engineering, Machine Learning (upcoming).',
    seeCoursework: 'See all coursework', honorsTitle: 'Honors', semester: 'Semester', languagesTitle: 'Languages',
    languages: [['Vietnamese', 'Native'], ['English', 'IELTS 6.5']],
    contactKicker: 'Contact', contactTitle: 'Let’s talk about an AI engineering internship',
    contactLead: 'I’m looking for an internship where I can contribute engineering fundamentals while growing in computer vision and vision-language work. Email is the fastest way to reach me.',
    newTab: 'opens in a new tab', opening: 'Opening in a new tab…', opened: 'Opened in a new tab', openingMail: 'Opening your email app…', cvRequested: 'CV download requested', emailCopied: 'Email address copied', copyHint: 'click to copy', copyFailed: 'Could not copy. Email:', calling: 'Opening your phone app…',
    emailMe: 'Copy email', phone: 'Phone', location: 'Location', back: 'Back to top',
    languageLabel: 'Language', languageChanged: 'Language: ', themeLabel: 'Dark mode', dismiss: 'Dismiss',
    utilityMenu: 'Settings', settingsDone: 'Done', settingsSaved: 'Settings saved', utilityOpen: 'Open settings menu', utilityClose: 'Close settings menu', themeDark: 'Dark', themeLight: 'Light',
  },
  vi: {
    skip: 'Bỏ qua đến nội dung chính',
    navLabel: 'Điều hướng chính',
    nav: { about: 'Giới thiệu', projects: 'Dự án', focus: 'Kỹ năng', coursework: 'Học phần', education: 'Học vấn', certificates: 'Chứng chỉ', contact: 'Liên hệ' },
    menuOpen: 'Mở menu', menuClose: 'Đóng menu', homeLabel: 'Lê Võ Nghĩa Hiệp — trang chủ',
    availability: 'Đang tìm thực tập kỹ sư AI',
    role: 'Sinh viên Kỹ thuật Máy tính tại HCMUT',
    intro: 'Mình là sinh viên Kỹ thuật Máy tính tại HCMUT, đang tìm cơ hội thực tập kỹ sư AI. Các dự án nhóm của mình gồm tối ưu lịch coi thi, phần mềm quản lý di chuyển và firmware STM32. Từ nền tảng đó, mình đang học sâu về thị giác máy tính, mô hình thị giác–ngôn ngữ và nhận thức cho robot.',
    educationLine: 'Kỹ sư Kỹ thuật Máy tính · HCMUT · Dự kiến tốt nghiệp tháng 10/2028',
    focusLabel: 'Hướng tập trung',
    focusAreas: ['Thị giác máy tính', 'Mô hình thị giác–ngôn ngữ', 'Nhận thức cho robot'],
    primaryCta: 'Xem dự án', cvCta: 'Tải CV', github: 'GitHub',
    facts: [
      ['Chương trình', 'Kỹ sư Kỹ thuật Máy tính'],
      ['Trường', 'HCMUT · Năm ba'],
      ['Tốt nghiệp', 'Dự kiến 10/2028'],
      ['Đã hoàn thành', '3 dự án nhóm'],
    ],
    aboutKicker: 'Giới thiệu', aboutTitle: 'Từ hệ thống đến nhận thức',
    about: [
      'Mô hình hóa toán học dạy mình diễn đạt bài toán thành các ràng buộc trước khi giải. Làm phần mềm và firmware dạy mình rằng một mô hình chỉ hữu ích khi chạy được trong hệ thống thật.',
      'Hướng nghiên cứu mình quan tâm là cách robot liên kết một câu lệnh ngôn ngữ với những gì camera nhìn thấy, rồi chọn hành động từ sự hiểu biết đó.',
    ],
    researchLabel: 'Câu hỏi nghiên cứu',
    research: 'Robot định vị câu lệnh “nhặt chiếc cốc đỏ bên trái” trong khung hình camera như thế nào, rồi quyết định làm gì?',
    workKicker: 'Dự án', workTitle: 'Dự án', workLead: 'Dự án cá nhân và dự án nhóm, mỗi dự án nêu bài toán, phần việc của mình và cách tiếp cận.',
    personalTitle: 'Dự án cá nhân', teamTitle: 'Dự án nhóm',
    personalEmpty: 'Các dự án cá nhân đang được hoàn thiện và sẽ xuất hiện ở đây khi công bố.',
    problem: 'Bài toán', contribution: 'Phần việc của mình', approach: 'Cách tiếp cận', outcome: 'Kết quả', source: 'Mã nguồn trên GitHub', demo: 'Xem demo',
    skillsKicker: 'Kỹ năng', skillsTitle: 'Kỹ năng', skillsLead: 'Các lĩnh vực AI mình theo đuổi, cùng ngôn ngữ, framework và công cụ mình sử dụng.',
    aiFields: 'Lĩnh vực AI', toolsTitle: 'Ngôn ngữ, framework & công cụ',
    certKicker: 'Chứng chỉ', certTitle: 'Chứng chỉ', certLead: 'Các khóa học và chứng chỉ mình đã hoàn thành, kèm link để xác minh.',
    certEmpty: 'Chứng chỉ sẽ sớm được cập nhật tại đây.', certEmptyNote: 'Mỗi chứng chỉ sẽ ghi đơn vị cấp, thời gian và link xác minh.',
    certView: 'Xác minh chứng chỉ', certCourses: 'Gồm các khóa', certType: { specialization: 'Chuyên ngành', course: 'Khóa học', professional: 'Chứng chỉ chuyên nghiệp', other: 'Chứng chỉ' }, certIssued: 'Cấp ngày',
    courseKicker: 'Học phần', courseTitle: 'Học phần theo hướng kỹ sư AI', courseLead: 'Các học phần kỹ thuật tại HCMUT, nhóm theo kỹ năng mà chúng xây dựng, kèm điểm hệ 10 và điểm chữ theo bảng điểm.',
    courseTabs: 'Nhóm học phần', completed: 'Đã hoàn thành', upcoming: 'Sắp học', pending: 'Chưa cập nhật', scoreLabel: 'Điểm và xếp loại',
    eduKicker: 'Học vấn & thành tích', eduTitle: 'Học vấn',
    university: 'Trường Đại học Bách khoa – ĐHQG TP.HCM (HCMUT)', degree: 'Kỹ sư Kỹ thuật Máy tính',
    period: '08/2024 – 10/2028 (dự kiến)', standing: 'Sinh viên năm ba', gpa: 'GPA', courseworkLine: 'Học phần liên quan: Đại số tuyến tính, Xác suất và thống kê, Mô hình hóa toán học, Cấu trúc dữ liệu và giải thuật, Kiến trúc máy tính, Hệ điều hành, Công nghệ phần mềm, Học máy (sắp học).',
    seeCoursework: 'Xem tất cả học phần', honorsTitle: 'Thành tích', semester: 'Học kỳ', languagesTitle: 'Ngoại ngữ',
    languages: [['Tiếng Việt', 'Bản ngữ'], ['Tiếng Anh', 'IELTS 6.5']],
    contactKicker: 'Liên hệ', contactTitle: 'Cùng trao đổi về cơ hội thực tập kỹ sư AI',
    contactLead: 'Mình đang tìm một vị trí thực tập để đóng góp nền tảng kỹ thuật và phát triển thêm về thị giác máy tính và thị giác–ngôn ngữ. Email là cách nhanh nhất để liên hệ với mình.',
    newTab: 'mở trong tab mới', opening: 'Đang mở trong tab mới…', opened: 'Đã mở trong tab mới', openingMail: 'Đang mở ứng dụng email…', cvRequested: 'Đã yêu cầu tải CV', emailCopied: 'Đã sao chép địa chỉ email', copyHint: 'bấm để sao chép', copyFailed: 'Không sao chép được. Email:', calling: 'Đang mở ứng dụng gọi điện…',
    emailMe: 'Sao chép email', phone: 'Điện thoại', location: 'Địa điểm', back: 'Lên đầu trang',
    languageLabel: 'Ngôn ngữ', languageChanged: 'Ngôn ngữ: ', themeLabel: 'Chế độ tối', dismiss: 'Đóng',
    utilityMenu: 'Cài đặt', settingsDone: 'Xong', settingsSaved: 'Đã lưu cài đặt', utilityOpen: 'Mở menu cài đặt', utilityClose: 'Đóng menu cài đặt', themeDark: 'Tối', themeLight: 'Sáng',
  },
} as const;

export type Copy = (typeof copy)[Locale];
