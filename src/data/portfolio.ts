// All facts on this page come from the owner's CV (public/resume.pdf, identical to "resume (4).pdf")
// and the existing repository. Do not add metrics, grades or demos that are not supplied by the owner.

export type Locale = 'en' | 'vi';
export type LocalizedText = Record<Locale, string>;

export type Project = {
  id: string;
  title: string;
  category: LocalizedText;
  team: LocalizedText;
  stack: readonly string[];
  problem: LocalizedText;
  contribution: LocalizedText;
  approach: LocalizedText;
  outcome: LocalizedText;
  href: string;
  visual: 'schedule' | 'mobility' | 'embedded';
};

export type Portrait = { src: string; width: number; height: number; alt: LocalizedText };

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
    src: 'portrait.webp', width: 800, height: 800,
    alt: {
      en: 'Lê Võ Nghĩa Hiệp in a white áo dài, looking to the left in front of a wall of green vines and violet flowers',
      vi: 'Lê Võ Nghĩa Hiệp mặc áo dài trắng, nhìn sang trái, phía sau là bức tường dây leo xanh và hoa tím',
    },
  } as Portrait | undefined,
};

export const projects: readonly Project[] = [
  {
    id: 'iap', title: 'Invigilation Allocation Problem (IAP)', visual: 'schedule',
    category: { en: 'Constraint optimization', vi: 'Tối ưu ràng buộc' },
    team: { en: 'Team project', vi: 'Dự án nhóm' },
    stack: ['Python', 'Z3', 'PuLP', 'SAT', 'ILP', 'Finite automata', 'Streamlit'],
    problem: { en: 'Assign 73 invigilators to 65 examination sessions while respecting availability, session rules and a fair workload.', vi: 'Phân công 73 giám thị cho 65 ca thi, đáp ứng lịch rảnh, quy định từng ca và khối lượng công việc công bằng.' },
    contribution: { en: 'Developed the constraint-based optimizer and designed the finite automata that validate candidate schedules.', vi: 'Phát triển bộ tối ưu dựa trên ràng buộc và thiết kế các finite automata để kiểm tra lịch ứng viên.' },
    approach: { en: 'Mathematical modeling with SAT and ILP formulations solved in Z3 and PuLP; automata verify every constraint before a schedule is accepted.', vi: 'Mô hình hóa toán học bằng SAT và ILP, giải với Z3 và PuLP; automata kiểm tra từng ràng buộc trước khi chấp nhận một lịch.' },
    outcome: { en: 'A scheduling system that checks feasibility and workload fairness.', vi: 'Hệ thống lập lịch kiểm tra được tính khả thi và độ công bằng khối lượng công việc.' },
    href: 'https://github.com/thongvoisme/CO2011-261-CC-2353150',
  },
  {
    id: 'mobility', title: 'Smart E-Mobility Hub', visual: 'mobility',
    category: { en: 'Full-stack platform', vi: 'Nền tảng full-stack' },
    team: { en: 'Team project', vi: 'Dự án nhóm' },
    stack: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Vite'],
    problem: { en: 'Run electric-vehicle reservations, parking and charging operations from one management platform.', vi: 'Vận hành đặt xe điện, bãi đỗ và trạm sạc trên cùng một nền tảng quản lý.' },
    contribution: { en: 'Designed and implemented the Student and Operator Workspaces, including interactive interfaces and operational dashboards.', vi: 'Thiết kế và xây dựng không gian Sinh viên và Điều hành, gồm giao diện tương tác và dashboard vận hành.' },
    approach: { en: 'React and TypeScript front end on a Node.js, Express.js and MongoDB back end.', vi: 'Front end React và TypeScript trên back end Node.js, Express.js và MongoDB.' },
    outcome: { en: 'The team platform supports vehicle redistribution, resource allocation and what-if simulation.', vi: 'Nền tảng của nhóm hỗ trợ tái phân bổ xe, phân bổ tài nguyên và mô phỏng what-if.' },
    href: 'https://github.com/waanney/Software_Engineer_HK261',
  },
  {
    id: 'traffic', title: 'Embedded Traffic Light Control System', visual: 'embedded',
    category: { en: 'Embedded firmware', vi: 'Firmware nhúng' },
    team: { en: 'Team project', vi: 'Dự án nhóm' },
    stack: ['C', 'STM32F103RB', 'STM32CubeIDE', 'STM32 HAL', 'GPIO', 'I2C', 'FSM'],
    problem: { en: 'Coordinate periodic and one-shot traffic-control tasks without blocking time-critical behaviour.', vi: 'Điều phối tác vụ định kỳ và one-shot cho đèn giao thông mà không chặn các hành vi cần đúng thời gian.' },
    contribution: { en: 'Built a cooperative task scheduler with O(1) update complexity, software timers and modular firmware interfaces.', vi: 'Xây dựng cooperative scheduler với độ phức tạp cập nhật O(1), software timer và các interface firmware mô-đun.' },
    approach: { en: 'Finite state machines drive automatic, manual and timing-adjustment modes on an STM32 board.', vi: 'Các máy trạng thái hữu hạn điều khiển chế độ tự động, thủ công và chỉnh thời gian trên board STM32.' },
    outcome: { en: 'Firmware with environmental sensing and an LCD display alongside the three control modes.', vi: 'Firmware tích hợp cảm biến môi trường và màn hình LCD cùng ba chế độ điều khiển.' },
    href: 'https://github.com/benhiepcse/CO3009-Traffic-Light',
  },
];

export const plannedStudies = [
  {
    id: 'tracking', title: { en: 'Real-time detection and tracking', vi: 'Phát hiện và theo dõi vật thể thời gian thực' },
    question: { en: 'How well do object identities hold across frames when detection and tracking run together on recorded video?', vi: 'Danh tính vật thể được giữ ổn định đến đâu qua các khung hình khi chạy phát hiện và theo dõi cùng lúc trên video?' },
    deliverable: { en: 'A detection-plus-tracking pipeline with a short evaluation notebook.', vi: 'Pipeline phát hiện và theo dõi kèm notebook đánh giá ngắn.' },
    stack: 'YOLO · PyTorch · OpenCV · ByteTrack',
  },
  {
    id: 'grounding', title: { en: 'Vision-language visual grounding', vi: 'Định vị vật thể theo mô tả ngôn ngữ' },
    question: { en: 'Can image–text features find the object named in a short instruction?', vi: 'Đặc trưng ảnh–văn bản có tìm được vật thể được nêu trong một câu lệnh ngắn không?' },
    deliverable: { en: 'A notebook that ranks image regions against a written phrase.', vi: 'Notebook xếp hạng các vùng ảnh theo một cụm mô tả.' },
    stack: 'CLIP · Transformers · Hugging Face',
  },
  {
    id: 'rgbd', title: { en: 'RGB-D robot perception', vi: 'Thị giác robot RGB-D' },
    question: { en: 'How can colour and depth together locate an object relative to the camera?', vi: 'Làm sao kết hợp màu và độ sâu để xác định vị trí vật thể so với camera?' },
    deliverable: { en: 'A point-cloud demo built from an RGB-D sequence.', vi: 'Demo point cloud dựng từ một chuỗi RGB-D.' },
    stack: 'OpenCV · Open3D · RGB-D',
  },
] as const;

/** Applied skills are tied to the completed project that used them. */
export const appliedSkills = [
  { area: { en: 'Optimization & modeling', vi: 'Tối ưu & mô hình hóa' }, items: 'Python · Z3 · PuLP · SAT · ILP · Finite automata', project: 'iap', projectTitle: 'IAP' },
  { area: { en: 'Full-stack software', vi: 'Phần mềm full-stack' }, items: 'React · TypeScript · Node.js · Express.js · MongoDB', project: 'mobility', projectTitle: 'Smart E-Mobility Hub' },
  { area: { en: 'Embedded firmware', vi: 'Firmware nhúng' }, items: 'C · STM32 HAL · GPIO · I2C · FSM', project: 'traffic', projectTitle: 'Traffic Light Control' },
] as const;

export const generalSkills = [
  { area: { en: 'Programming languages', vi: 'Ngôn ngữ lập trình' }, items: 'Python · C · C++ · Java · JavaScript · TypeScript · SQL · Bash' },
  { area: { en: 'Developer tools', vi: 'Công cụ phát triển' }, items: 'Git · GitHub · Linux · VS Code' },
] as const;

/** Topics listed in the CV that are being studied for the planned AI work. */
export const studyFocus = [
  { area: { en: 'Computer vision', vi: 'Thị giác máy tính' }, items: 'Object detection · Segmentation · Tracking · Depth/pose estimation' },
  { area: { en: 'Vision-language models', vi: 'Mô hình thị giác–ngôn ngữ' }, items: 'ViT · CLIP · VQA · Visual grounding · Multimodal learning' },
  { area: { en: 'Robot perception', vi: 'Nhận thức cho robot' }, items: 'Camera calibration · Stereo vision · RGB-D · 6-DoF pose · Visual SLAM' },
  { area: { en: 'Deep learning', vi: 'Học sâu' }, items: 'CNNs · RNNs · LSTMs · Transformers · Attention · Transfer learning · Fine-tuning' },
  { area: { en: 'Machine learning & NLP', vi: 'Học máy & NLP' }, items: 'Supervised/unsupervised learning · Model evaluation · Tokenization · Prompt engineering · RAG' },
  { area: { en: 'Frameworks', vi: 'Thư viện' }, items: 'PyTorch · Torchvision · OpenCV · Hugging Face · YOLO · Scikit-learn · NumPy · Pandas · Matplotlib' },
] as const;

export type CourseIcon = 'sigma' | 'function' | 'grid' | 'dice' | 'network' | 'chart' | 'terminal' | 'code' | 'tree' | 'cpu' | 'layers' | 'git' | 'brain';
export type Course = {
  id: string;
  name: LocalizedText;
  icon: CourseIcon;
  status: 'completed' | 'upcoming';
  /** Owner-supplied only. Leave undefined until provided. */
  code?: string;
  score?: string;
  grade?: string;
};
export type CourseTrack = { id: string; label: LocalizedText; courses: readonly Course[] };

/** The 13 courses listed in the CV, grouped into AI Engineer tracks. Scores stay empty until the owner supplies them. */
export const courseTracks: readonly CourseTrack[] = [
  {
    id: 'math', label: { en: 'Math & Modeling', vi: 'Toán & Mô hình' }, courses: [
      { id: 'calc1', name: { en: 'Calculus 1', vi: 'Giải tích 1' }, icon: 'function', status: 'completed' },
      { id: 'calc2', name: { en: 'Calculus 2', vi: 'Giải tích 2' }, icon: 'function', status: 'completed' },
      { id: 'linalg', name: { en: 'Linear Algebra', vi: 'Đại số tuyến tính' }, icon: 'grid', status: 'completed' },
      { id: 'prob', name: { en: 'Probability and Statistics', vi: 'Xác suất và thống kê' }, icon: 'dice', status: 'completed' },
      { id: 'model', name: { en: 'Mathematical Modeling', vi: 'Mô hình hóa toán học' }, icon: 'chart', status: 'completed' },
      { id: 'discrete', name: { en: 'Discrete Structures for Computing', vi: 'Cấu trúc rời rạc cho khoa học máy tính' }, icon: 'network', status: 'completed' },
    ],
  },
  {
    id: 'programming', label: { en: 'Programming & Algorithms', vi: 'Lập trình & Giải thuật' }, courses: [
      { id: 'intro', name: { en: 'Introduction to Computing', vi: 'Nhập môn điện toán' }, icon: 'terminal', status: 'completed' },
      { id: 'pf', name: { en: 'Programming Fundamentals', vi: 'Kỹ thuật lập trình' }, icon: 'code', status: 'completed' },
      { id: 'dsa', name: { en: 'Data Structures and Algorithms', vi: 'Cấu trúc dữ liệu và giải thuật' }, icon: 'tree', status: 'completed' },
    ],
  },
  {
    id: 'systems', label: { en: 'Computer Systems', vi: 'Hệ thống máy tính' }, courses: [
      { id: 'arch', name: { en: 'Computer Architecture', vi: 'Kiến trúc máy tính' }, icon: 'cpu', status: 'completed' },
      { id: 'os', name: { en: 'Operating Systems', vi: 'Hệ điều hành' }, icon: 'layers', status: 'completed' },
    ],
  },
  {
    id: 'software', label: { en: 'Software Engineering', vi: 'Công nghệ phần mềm' }, courses: [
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
    nav: { about: 'About', projects: 'Work', studies: 'AI studies', focus: 'Skills', coursework: 'Coursework', education: 'Education', contact: 'Contact' },
    menuOpen: 'Open menu', menuClose: 'Close menu', homeLabel: 'Lê Võ Nghĩa Hiệp — home',
    availability: 'Open to AI engineering internships',
    role: 'Computer Engineering student at HCMUT',
    intro: 'I’m a Computer Engineering student at HCMUT pursuing an AI engineering internship. My team projects span exam scheduling optimization, mobility software, and STM32 firmware. I’m building on that experience to study computer vision, vision-language models, and robot perception.',
    educationLine: 'B.E. in Computer Engineering · HCMUT · Expected October 2028',
    focusLabel: 'Focus areas',
    focusAreas: ['Computer vision', 'Vision-language models', 'Robot perception'],
    primaryCta: 'View selected work', cvCta: 'Download CV', github: 'GitHub',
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
    workKicker: 'Completed team projects', workTitle: 'Selected work', workLead: 'Each project lists the problem, my part of the team effort, the technical approach and the evidence.',
    problem: 'Problem', contribution: 'My contribution', approach: 'Approach', outcome: 'Result', source: 'Source on GitHub', evidence: 'Project evidence',
    studiesKicker: 'Next', studiesTitle: 'Planned AI studies', studiesLead: 'Ideas I intend to build next. None of them has started yet, so there are no demos or results.',
    plannedStatus: 'Planned · not started', question: 'Question', deliverable: 'Intended deliverable',
    focusKicker: 'Technical focus', focusTitle: 'Skills, by evidence',
    appliedTitle: 'Applied in completed work', appliedLead: 'Each group links to the project where I used it.', usedIn: 'Used in',
    generalTitle: 'Languages and tools',
    studyTitle: 'Currently studying', studyLead: 'Topics from my CV that I am studying for the planned AI work. Not yet backed by a finished project.',
    courseKicker: 'Coursework', courseTitle: 'Courses by AI Engineer track', courseLead: 'Courses completed at HCMUT, grouped by the skill they build. Scores appear once I add them.',
    courseTabs: 'Course tracks', completed: 'Completed', upcoming: 'Upcoming', pending: 'Pending', scoreLabel: 'Score and grade',
    eduKicker: 'Education & honors', eduTitle: 'Education',
    university: 'Ho Chi Minh City University of Technology (HCMUT)', degree: 'Bachelor of Engineering in Computer Engineering',
    period: 'Aug 2024 – Oct 2028 (expected)', standing: 'Junior', gpa: 'GPA', courseworkLine: 'Relevant coursework: Linear Algebra, Probability and Statistics, Mathematical Modeling, Data Structures and Algorithms, Computer Architecture, Operating Systems, Software Engineering, Machine Learning (upcoming).',
    seeCoursework: 'See all coursework', honorsTitle: 'Honors', semester: 'Semester', languagesTitle: 'Languages',
    languages: [['Vietnamese', 'Native'], ['English', 'IELTS 6.0']],
    contactKicker: 'Contact', contactTitle: 'Let’s talk about an AI engineering internship',
    contactLead: 'I’m looking for an internship where I can contribute engineering fundamentals while growing in computer vision and vision-language work. Email is the fastest way to reach me.',
    newTab: 'opens in a new tab', opening: 'Opening in a new tab…', opened: 'Opened in a new tab', openingMail: 'Opening your email app…', cvRequested: 'CV download requested', calling: 'Opening your phone app…',
    emailMe: 'Email me', phone: 'Phone', location: 'Location', back: 'Back to top',
    languageLabel: 'Language', languageChanged: 'Language: ', themeLabel: 'Dark mode', dismiss: 'Dismiss',
    utilityMenu: 'Settings', utilityOpen: 'Open settings menu', utilityClose: 'Close settings menu', themeDark: 'Dark', themeLight: 'Light',
  },
  vi: {
    skip: 'Bỏ qua đến nội dung chính',
    navLabel: 'Điều hướng chính',
    nav: { about: 'Giới thiệu', projects: 'Dự án', studies: 'Đề tài AI', focus: 'Kỹ năng', coursework: 'Học phần', education: 'Học vấn', contact: 'Liên hệ' },
    menuOpen: 'Mở menu', menuClose: 'Đóng menu', homeLabel: 'Lê Võ Nghĩa Hiệp — trang chủ',
    availability: 'Đang tìm thực tập kỹ sư AI',
    role: 'Sinh viên Kỹ thuật Máy tính tại HCMUT',
    intro: 'Mình là sinh viên Kỹ thuật Máy tính tại HCMUT, đang tìm cơ hội thực tập kỹ sư AI. Các dự án nhóm của mình gồm tối ưu lịch coi thi, phần mềm quản lý di chuyển và firmware STM32. Từ nền tảng đó, mình đang học sâu về thị giác máy tính, mô hình thị giác–ngôn ngữ và nhận thức cho robot.',
    educationLine: 'Kỹ sư Kỹ thuật Máy tính · HCMUT · Dự kiến tốt nghiệp tháng 10/2028',
    focusLabel: 'Hướng tập trung',
    focusAreas: ['Thị giác máy tính', 'Mô hình thị giác–ngôn ngữ', 'Nhận thức cho robot'],
    primaryCta: 'Xem dự án tiêu biểu', cvCta: 'Tải CV', github: 'GitHub',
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
    workKicker: 'Dự án nhóm đã hoàn thành', workTitle: 'Dự án tiêu biểu', workLead: 'Mỗi dự án nêu bài toán, phần việc của mình trong nhóm, cách tiếp cận kỹ thuật và minh chứng.',
    problem: 'Bài toán', contribution: 'Phần việc của mình', approach: 'Cách tiếp cận', outcome: 'Kết quả', source: 'Mã nguồn trên GitHub', evidence: 'Minh chứng dự án',
    studiesKicker: 'Tiếp theo', studiesTitle: 'Đề tài AI dự kiến', studiesLead: 'Những ý tưởng mình dự định làm tiếp. Chưa đề tài nào bắt đầu nên chưa có demo hay kết quả.',
    plannedStatus: 'Dự kiến · chưa bắt đầu', question: 'Câu hỏi', deliverable: 'Sản phẩm dự kiến',
    focusKicker: 'Năng lực kỹ thuật', focusTitle: 'Kỹ năng theo minh chứng',
    appliedTitle: 'Đã áp dụng trong dự án', appliedLead: 'Mỗi nhóm kỹ năng dẫn tới dự án đã dùng nó.', usedIn: 'Dùng trong',
    generalTitle: 'Ngôn ngữ và công cụ',
    studyTitle: 'Đang học', studyLead: 'Các chủ đề trong CV mà mình đang học để chuẩn bị cho đề tài AI. Chưa có dự án hoàn chỉnh làm minh chứng.',
    courseKicker: 'Học phần', courseTitle: 'Học phần theo hướng kỹ sư AI', courseLead: 'Các học phần đã học tại HCMUT, nhóm theo kỹ năng mà chúng xây dựng. Điểm sẽ hiển thị khi mình cập nhật.',
    courseTabs: 'Nhóm học phần', completed: 'Đã hoàn thành', upcoming: 'Sắp học', pending: 'Chưa cập nhật', scoreLabel: 'Điểm và xếp loại',
    eduKicker: 'Học vấn & thành tích', eduTitle: 'Học vấn',
    university: 'Trường Đại học Bách khoa – ĐHQG TP.HCM (HCMUT)', degree: 'Kỹ sư Kỹ thuật Máy tính',
    period: '08/2024 – 10/2028 (dự kiến)', standing: 'Sinh viên năm ba', gpa: 'GPA', courseworkLine: 'Học phần liên quan: Đại số tuyến tính, Xác suất và thống kê, Mô hình hóa toán học, Cấu trúc dữ liệu và giải thuật, Kiến trúc máy tính, Hệ điều hành, Công nghệ phần mềm, Học máy (sắp học).',
    seeCoursework: 'Xem tất cả học phần', honorsTitle: 'Thành tích', semester: 'Học kỳ', languagesTitle: 'Ngoại ngữ',
    languages: [['Tiếng Việt', 'Bản ngữ'], ['Tiếng Anh', 'IELTS 6.0']],
    contactKicker: 'Liên hệ', contactTitle: 'Cùng trao đổi về cơ hội thực tập kỹ sư AI',
    contactLead: 'Mình đang tìm một vị trí thực tập để đóng góp nền tảng kỹ thuật và phát triển thêm về thị giác máy tính và thị giác–ngôn ngữ. Email là cách nhanh nhất để liên hệ với mình.',
    newTab: 'mở trong tab mới', opening: 'Đang mở trong tab mới…', opened: 'Đã mở trong tab mới', openingMail: 'Đang mở ứng dụng email…', cvRequested: 'Đã yêu cầu tải CV', calling: 'Đang mở ứng dụng gọi điện…',
    emailMe: 'Gửi email', phone: 'Điện thoại', location: 'Địa điểm', back: 'Lên đầu trang',
    languageLabel: 'Ngôn ngữ', languageChanged: 'Ngôn ngữ: ', themeLabel: 'Chế độ tối', dismiss: 'Đóng',
    utilityMenu: 'Cài đặt', utilityOpen: 'Mở menu cài đặt', utilityClose: 'Đóng menu cài đặt', themeDark: 'Tối', themeLight: 'Sáng',
  },
} as const;

export type Copy = (typeof copy)[Locale];
