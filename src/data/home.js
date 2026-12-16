/** Content of the home page sections. Text is bilingual: { vi, en } (a plain string is the same in both). */

/** Hero: the four labels that fly out of the retro computer while scrolling. */
export const heroLayers = [
  { name: 'Java & Spring Boot', short: 'Spring Boot' },
  { name: 'React Frontend', short: 'React & TypeScript' },
  { name: 'MySQL & JUnit', short: 'MySQL & JUnit' },
  { name: 'REST API & JWT', short: 'REST API & JWT' },
];

/** Words in the scrolling marquee under the hero. */
export const skillsBand = [
  'React & TypeScript',
  'Spring Boot',
  'Docker & Git',
  'MySQL & SQL Server',
  'REST API & JWT',
];

/** About: short facts next to the bio. */
export const aboutFacts = [
  { term: 'HCMUTE', value: { vi: 'Phát triển Phần mềm, GPA 3.63', en: 'Software Development, GPA 3.63' } },
  {
    term: 'HackerRank',
    value: { vi: '5 chứng chỉ: Java, REST API, SQL', en: '5 certificates: Java, REST API, SQL' },
  },
  { term: { vi: 'Thực tập', en: 'Internships' }, value: { vi: 'Backend tại HCMUTE, Fullstack tại SCS', en: 'Backend at HCMUTE, Fullstack at SCS' } },
];

/**
 * About: work experience, then education.
 * Source: the CV (public/files/CV_TRAN_VAN_DU.pdf). Keep titles, organisations and dates as written there.
 * Each item: title, period, role (position or programme), a one-line scope (text) and optional bullet points.
 * Period, role, scope and points are each shown on their own line.
 */
export const timeline = [
  {
    title: {
      vi: 'Đại học Sư phạm Kỹ thuật TP.HCM (HCMUTE)',
      en: 'Ho Chi Minh City University of Technology and Education (HCMUTE)',
    },
    period: { vi: '12/2022 – nay (đang học)', en: '12/2022 – Present (in progress)' },
    role: { vi: 'Phát triển Phần mềm, GPA 3.63', en: 'Software Development, GPA 3.63' },
    text: {
      vi: 'Ngành học hiện tại, theo định hướng Java backend và fullstack mà mình theo đuổi qua hai kỳ thực tập và các dự án nhóm.',
      en: 'My current programme, aligned with the Java backend and fullstack direction I have followed through two internships and team projects.',
    },
  },
  {
    title: {
      vi: 'Đại học Bách khoa TP.HCM (HCMUT)',
      en: 'Ho Chi Minh City University of Technology (HCMUT)',
    },
    period: '10/2015 – 10/2019',
    role: { vi: 'Kỹ thuật Hàng không', en: 'Aeronautical Engineering' },
    text: {
      vi: 'Học Kỹ thuật Hàng không trước khi chuyển sang phát triển phần mềm.',
      en: 'Studied Aeronautical Engineering before moving into software development.',
    },
  },
  {
    title: {
      vi: 'Backend Developer (Thực tập & Fresher) — HCMUTE',
      en: 'Backend Developer (Intern & Fresher) — HCMUTE',
    },
    period: '06/2025 – 10/2025',
    role: { vi: 'Backend Developer (Thực tập & Fresher)', en: 'Backend Developer (Intern & Fresher)' },
    text: {
      vi: 'Phát triển phía backend bằng Java Spring và kết nối với frontend Angular của nhóm.',
      en: 'Backend development with Java and Spring, connected to the team’s Angular frontend.',
    },
    points: [
      {
        vi: 'Xây REST API cho các tính năng CRUD, tách thành controller và service.',
        en: 'Built REST APIs for CRUD features, organised into controllers and services.',
      },
      {
        vi: 'Lưu dữ liệu bằng Spring Data JPA/Hibernate.',
        en: 'Persisted data with Spring Data JPA/Hibernate.',
      },
      {
        vi: 'Làm đăng nhập, phân quyền theo vai trò và quản lý phiên với Spring Security.',
        en: 'Implemented login, role-based access and session handling with Spring Security.',
      },
      {
        vi: 'Tích hợp API với nhóm frontend Angular; viết test JUnit/Mockito và kiểm tra endpoint bằng Postman.',
        en: 'Integrated the APIs with the Angular frontend team; wrote JUnit/Mockito tests and checked endpoints in Postman.',
      },
    ],
  },
  {
    title: { vi: 'Thực tập sinh Fullstack — SCS Company', en: 'Fullstack Developer Intern — SCS Company' },
    period: '10/2024 – 02/2025',
    role: { vi: 'Fullstack Developer (Thực tập)', en: 'Fullstack Developer (Internship)' },
    text: {
      vi: 'Thực tập fullstack, làm cả frontend AngularJS và backend Java trên SQL Server.',
      en: 'Fullstack internship covering AngularJS frontend work and Java backend work on SQL Server.',
    },
    points: [
      {
        vi: 'Phát triển tính năng frontend bằng AngularJS và kết nối giao diện với REST API.',
        en: 'Developed AngularJS frontend features and connected the screens to REST services.',
      },
      {
        vi: 'Viết API Java truy cập SQL Server qua Hibernate/JPA.',
        en: 'Wrote Java backend APIs that access SQL Server through Hibernate/JPA.',
      },
      {
        vi: 'Xây UI component và service backend dùng lại được.',
        en: 'Built reusable UI components and backend services.',
      },
      {
        vi: 'Tìm và sửa lỗi trong ứng dụng.',
        en: 'Investigated and fixed application defects.',
      },
    ],
  },
];

/** Skills section: the five focus areas. */
export const expertise = [
  {
    glyph: 'API',
    title: { vi: 'Backend Java Spring', en: 'Java Spring Backend' },
    text: {
      vi: 'Xây REST API với Spring Boot, Spring MVC và Spring Data JPA/Hibernate theo mô hình controller – service – repository.',
      en: 'REST APIs with Spring Boot, Spring MVC and Spring Data JPA/Hibernate, structured as controllers, services and repositories.',
    },
    tools: ['Java', 'Spring Boot', 'Spring MVC', 'JPA/Hibernate'],
  },
  {
    glyph: 'Sec',
    title: { vi: 'Bảo mật & Xác thực', en: 'Security & Auth' },
    text: {
      vi: 'Đăng nhập, phân quyền theo vai trò, băm mật khẩu bằng BCrypt, JWT, OAuth2 và xác thực hai lớp với Spring Security.',
      en: 'Login, role-based access, BCrypt password hashing, JWT, OAuth2 and two-factor authentication with Spring Security.',
    },
    tools: ['Spring Security', 'JWT', 'OAuth2', '2FA'],
  },
  {
    glyph: 'UI',
    title: 'Frontend React',
    text: {
      vi: 'Xây giao diện React/TypeScript responsive, kết nối API và quản lý luồng người dùng từ tìm kiếm đến thanh toán.',
      en: 'Responsive React/TypeScript interfaces wired to APIs, covering flows from search to checkout.',
    },
    tools: ['ReactJS', 'TypeScript', 'Tailwind CSS', 'AngularJS'],
  },
  {
    glyph: 'DB',
    title: { vi: 'Thiết kế cơ sở dữ liệu', en: 'Database Design' },
    text: {
      vi: 'Thiết kế ERD, schema MySQL/SQL Server và ánh xạ JPA cho hồ sơ, việc làm, đơn hàng và giao dịch.',
      en: 'ERDs, MySQL/SQL Server schemas and JPA mappings for profiles, jobs, orders and transactions.',
    },
    tools: ['MySQL', 'SQL Server', 'ERD'],
  },
  {
    glyph: 'QA',
    title: { vi: 'Kiểm thử & Triển khai', en: 'Testing & Delivery' },
    text: {
      vi: 'Viết unit test JUnit/Mockito, kiểm tra endpoint bằng Postman, đóng gói Docker và deploy lên Vercel.',
      en: 'JUnit/Mockito unit tests, endpoint checks in Postman, Docker packaging and Vercel deployments.',
    },
    tools: ['JUnit', 'Mockito', 'Postman', 'Docker', 'Git'],
  },
];

/** Skills section: full tech stack grouped by area. */
export const skillGroups = [
  {
    label: { vi: 'Backend', en: 'Backend' },
    items: [
      'Java',
      'Python',
      'C',
      'Spring Boot',
      'Spring MVC',
      'Spring Security',
      'Spring Data JPA / Hibernate',
      'RESTful API',
      'JWT Authentication',
      'OAuth2',
    ],
  },
  {
    label: { vi: 'Frontend', en: 'Frontend' },
    items: [
      'ReactJS',
      'TypeScript',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Responsive Web Design',
      'AngularJS',
      'Bootstrap',
    ],
  },
  {
    label: { vi: 'Cơ sở dữ liệu', en: 'Database' },
    items: ['MySQL', 'SQL Server', 'MongoDB', 'Database Design', 'ERD'],
  },
  { label: { vi: 'Kiểm thử', en: 'Testing' }, items: ['JUnit', 'Mockito', 'Postman (API testing)'] },
  {
    label: { vi: 'Công cụ', en: 'Tools' },
    items: [
      'Git / GitHub',
      'GitLab',
      'Docker',
      'IntelliJ IDEA',
      'VS Code',
      'Eclipse',
      'Postman',
      'Swagger / OpenAPI',
      'MySQL Workbench',
      'SQL Server Management Studio',
      'MongoDB Compass',
      'Figma',
      'Jira',
      'Trello',
      'Vercel',
      'Netlify',
      'Cloudinary',
    ],
  },
  {
    // Gemini API is used in the BookNest chatbot; the rest are day-to-day assistants.
    label: { vi: 'AI & Công cụ hỗ trợ', en: 'AI & Productivity' },
    items: [
      'Gemini API',
      'AI Chatbot Integration',
      'Prompt Engineering',
      'ChatGPT',
      'Claude / Claude Code',
      'Google Gemini',
      'GitHub Copilot',
      'Cursor',
      'Google Antigravity',
      'NotebookLM',
    ],
  },
];

/** HackerRank certificates (image + PDF). */
export const certificates = [
  {
    name: 'Java (Basic)',
    image: '/assets/images/certificates/hackerrank-java-basic.webp',
    file: '/files/certificates/hackerrank-java-basic.pdf',
  },
  {
    name: 'Problem Solving (Basic)',
    image: '/assets/images/certificates/hackerrank-problem-solving-basic.webp',
    file: '/files/certificates/hackerrank-problem-solving-basic.pdf',
  },
  {
    name: 'REST API (Intermediate)',
    image: '/assets/images/certificates/hackerrank-rest-api-intermediate.webp',
    file: '/files/certificates/hackerrank-rest-api-intermediate.pdf',
  },
  {
    name: 'SQL (Intermediate)',
    image: '/assets/images/certificates/hackerrank-sql-intermediate.webp',
    file: '/files/certificates/hackerrank-sql-intermediate.pdf',
  },
  {
    name: 'SQL (Advanced)',
    image: '/assets/images/certificates/hackerrank-sql-advanced.webp',
    file: '/files/certificates/hackerrank-sql-advanced.pdf',
  },
];

/** How I work: six steps. */
export const processSteps = [
  {
    name: { vi: 'Trao đổi', en: 'Brief' },
    text: {
      vi: 'Trước tiên, mình muốn biết bạn đang cần làm gì và ai sẽ dùng sản phẩm. Từ đó, hai bên chọn những việc cần làm trước.',
      en: 'We align on the problem, audience, and success criteria, then agree on scope and priorities.',
    },
    provide: { vi: 'Bối cảnh và mục tiêu dự án', en: 'Project context and goals' },
    receive: { vi: 'Phạm vi và kế hoạch ban đầu', en: 'A clear brief and first plan' },
    state: { vi: 'Trao đổi', en: 'Brief' },
  },
  {
    name: { vi: 'Lập kế hoạch', en: 'Plan' },
    text: {
      vi: 'Mình chia công việc thành từng phần nhỏ và gửi bạn xem. Phần nào còn chưa rõ thì cùng sửa lại trước khi bắt tay vào làm.',
      en: 'Turn the brief into user flows, system structure, milestones, and a reviewable list of deliverables.',
    },
    provide: { vi: 'Thông tin đầu vào và phản hồi của bạn', en: 'Feedback on priorities' },
    receive: { vi: 'Bản kế hoạch dự án để thống nhất', en: 'An approved project outline' },
    state: { vi: 'Lập kế hoạch', en: 'Planning' },
  },
  {
    name: { vi: 'Thiết kế', en: 'Design' },
    text: {
      vi: 'Mình vẽ giao diện trên Figma để bạn hình dung cách sử dụng. Hai bên xem lại bố cục, màu sắc và bản trên điện thoại trước khi viết code.',
      en: 'Map the experience and refine the visual system across the screens the project needs.',
    },
    provide: { vi: 'Góp ý của bạn', en: 'Timely feedback' },
    receive: { vi: 'Luồng và giao diện đã duyệt', en: 'Reviewed flows and UI' },
    state: { vi: 'Thiết kế', en: 'Design' },
  },
  {
    name: { vi: 'Phát triển', en: 'Development' },
    text: {
      vi: 'Khi bản thiết kế đã ổn, mình bắt đầu viết code. Bạn sẽ có bản chạy thử để xem tiến độ và góp ý khi cần.',
      en: 'Build the approved experience, connect the API and data layer, and keep progress visible.',
    },
    provide: { vi: 'Phản hồi khi cần làm rõ yêu cầu', en: 'Answers to implementation questions' },
    receive: { vi: 'Phiên bản hoạt động để bạn trải nghiệm', en: 'A working version for review' },
    state: { vi: 'Phát triển', en: 'Development' },
  },
  {
    name: { vi: 'Kiểm thử', en: 'Testing' },
    text: {
      vi: 'Mình thử các thao tác chính trên máy tính và điện thoại, kiểm tra lỗi rồi sửa lại. Bạn cũng dùng thử để xem còn chỗ nào vướng.',
      en: 'Check key flows, responsive layouts, and error states before handoff.',
    },
    provide: { vi: 'Rà soát lần cuối', en: 'A final review' },
    receive: { vi: 'Sản phẩm đã kiểm thử', en: 'A tested release candidate' },
    state: { vi: 'Kiểm thử', en: 'Testing' },
  },
  {
    name: { vi: 'Bàn giao', en: 'Launch' },
    text: {
      vi: 'Mình gửi mã nguồn, hướng dẫn cách chạy và những ghi chú cần thiết. Nếu có vấn đề trong giai đoạn đầu sử dụng, mình sẽ cùng bạn kiểm tra.',
      en: 'Ship the finished work, provide handoff notes, and help with launch follow-up.',
    },
    provide: { vi: 'Xác nhận bàn giao', en: 'Approval to launch' },
    receive: { vi: 'Sản phẩm và tài liệu bàn giao', en: 'Project files and handoff' },
    state: { vi: 'Bàn giao', en: 'Handoff' },
  },
];

/** Process: quick links under the steps. */
export const processLinks = [
  { vi: 'Backend Java Spring Boot', en: 'Java Spring Boot backend' },
  'React & TypeScript',
  'Docker & Git',
  'REST API & JWT',
  'MySQL & JUnit',
];

/** FAQ. Answers may contain simple inline HTML (links, bold). */
export const faq = [
  {
    id: 'roles',
    question: { vi: 'Bạn đang tìm cơ hội nào?', en: 'What opportunities are you looking for?' },
    answer: {
      vi: ['Mình đang tìm vị trí Fresher hoặc Junior Fullstack, Java Backend hay React Developer.'],
      en: ['A Fresher or Junior Fullstack, Java Backend or React Developer role.'],
    },
  },
  {
    id: 'stack',
    question: { vi: 'Bạn thường dùng công nghệ nào?', en: 'Which technologies do you work with?' },
    answer: {
      vi: [
        'Backend mình dùng Java, Spring Boot, Spring Security và JPA/Hibernate với MySQL hoặc SQL Server; frontend dùng ReactJS, TypeScript và Tailwind CSS.',
      ],
      en: [
        'Java, Spring Boot, Spring Security and JPA/Hibernate with MySQL or SQL Server on the back end; ReactJS, TypeScript and Tailwind CSS on the front end.',
      ],
    },
  },
  {
    id: 'qa',
    question: { vi: 'Bạn đã có kinh nghiệm làm việc chưa?', en: 'Do you have work experience?' },
    answer: {
      vi: [
        'Mình đã thực tập Backend Developer tại HCMUTE và Fullstack Developer tại SCS Company, làm REST API, phân quyền và kiểm thử với JUnit/Mockito.',
      ],
      en: [
        'I interned as a Backend Developer at HCMUTE and as a Fullstack Developer at SCS Company, building REST APIs, access control and JUnit/Mockito tests.',
      ],
    },
  },
  {
    id: 'research',
    question: { vi: 'Bạn có chứng chỉ nào?', en: 'Do you have any certifications?' },
    answer: {
      vi: [
        'Mình có 5 chứng chỉ HackerRank: Java (Basic), Problem Solving (Basic), REST API (Intermediate), SQL (Intermediate) và SQL (Advanced). <a href="#research">Xem chứng chỉ</a>.',
      ],
      en: [
        'Five HackerRank certificates: Java (Basic), Problem Solving (Basic), REST API (Intermediate), SQL (Intermediate) and SQL (Advanced). <a href="#research">See the certifications</a>.',
      ],
    },
  },
  {
    id: 'work',
    question: { vi: 'Có thể xem các sản phẩm bạn đã làm ở đâu?', en: 'Where can I see your work?' },
    answer: {
      vi: [
        'Các dự án DuLand, TalentHub và BookNest nằm ngay trên trang chủ, kèm link GitHub; các công cụ nằm ở trang Thư viện Tool (/tools). <a href="#projects">Xem dự án</a>.',
      ],
      en: [
        'DuLand, TalentHub and BookNest are on the home page with GitHub links; the tools live in the Tools Hub. <a href="#projects">Browse selected projects</a>.',
      ],
    },
  },
  {
    id: 'contact',
    question: { vi: 'Làm sao để liên hệ với bạn?', en: 'How can I contact you?' },
    answer: {
      vi: [
        'Bạn gửi email hoặc gọi cho mình theo thông tin bên dưới nhé. Nếu đã có mô tả công việc, bạn gửi kèm để mình đọc trước. <a href="mailto:tranvandu1409@gmail.com">tranvandu1409@gmail.com</a>, <a href="tel:84358768117">(+84) 358 768 117</a>, <a href="https://zalo.me/0358768117" target="_blank" rel="noreferrer">Zalo</a>.',
      ],
      en: [
        'Email or call me directly. I’ll follow up to discuss the role and its scope. <a href="mailto:tranvandu1409@gmail.com">tranvandu1409@gmail.com</a>, <a href="tel:84358768117">(+84) 358 768 117</a>, <a href="https://zalo.me/0358768117" target="_blank" rel="noreferrer">Zalo</a>.',
      ],
    },
  },
];
