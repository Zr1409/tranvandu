/**
 * Full-stack web projects (3): DuLand, WorkNest, BookNest.
 *
 * Sources of truth: the CV (public/files/CV_TRAN_VAN_DU.pdf) and the public GitHub
 * repositories linked below. Keep every claim traceable to one of them; do not add
 * figures, users or features that neither source shows.
 *
 * Where each field appears:
 *   status, year      chips on the project card, related cards and the detail hero
 *   summary           card text and the detail hero (1–2 sentences)
 *   description       first paragraph of the detail page overview
 *   details           headed sections on the detail page (role, problem & solution...)
 *   metrics           "Key highlights" box on the detail page (2–3 items)
 *   pipeline          architecture steps on the detail page
 *   tags              technology stack (search + tag pills)
 */
const fullstackProjects = [
  {
    id: 'gh-duland',
    slug: 'duland',
    title: { vi: 'DuLand — Nhận diện thương hiệu & Frontend', en: 'DuLand — Brand Identity & Frontend' },
    category: 'fullstack',
    status: 'Solo project',
    year: '12/2026',
    featured: true,
    summary: {
      vi: 'Bộ nhận diện DuLand Residences do mình thiết kế, áp lên một website bất động sản tĩnh nhiều trang: intro SVG vẽ logo, icon cài đặt như ứng dụng và tour 360° mang thương hiệu, đang chạy tại duland.tranvandu.cv.',
      en: 'A brand identity I designed for DuLand Residences and rolled out across a multi-page static real-estate website, with an SVG logo intro, installable app icons and a branded 360° tour, live at duland.tranvandu.cv.',
    },
    description: {
      vi: 'DuLand Residences là thương hiệu bất động sản mình tự tạo cho một website giới thiệu dự án có sẵn (HTML, CSS, JavaScript, không có bước build). Mình làm một mình từ logo đến lúc đưa lên mạng: thiết kế nhận diện, thay thương hiệu trên mọi trang, gắn thương hiệu cho tour 360° nhúng và deploy lên subdomain riêng.',
      en: 'DuLand Residences is a real-estate brand I created for an existing project-showcase website built with plain HTML, CSS and JavaScript and no build step. I worked alone from the first logo sketch to the live site: designing the identity, rebranding every page, branding the embedded 360° tour and deploying it to my own subdomain.',
    },
    details: [
      {
        heading: { vi: 'Vai trò, nhóm và thời gian', en: 'Role, team and timeline' },
        body: {
          vi: 'Dự án cá nhân, mình làm một mình cả thiết kế thương hiệu, giao diện và frontend. Thực hiện tháng 12/2026.',
          en: 'Solo project: I handled the brand design, the interface work and the frontend. Built in December 2026.',
        },
      },
      {
        heading: { vi: 'Vấn đề & Giải pháp', en: 'Problem & solution' },
        body: {
          vi: 'Website có sẵn cần một bộ nhận diện riêng, dùng nhất quán trên mọi trang, ảnh động và tour 360° nhúng, mà không làm hỏng phần đang chạy. Mình gom mọi quy tắc thương hiệu vào một lớp CSS ở cuối app.css, cho logo tham chiếu theo tên file cố định và chỉ phủ lớp CSS lên tour 360° thay vì sửa nội dung của bên cung cấp.',
          en: 'The existing site needed an identity of its own, applied consistently across every page, animation and the embedded 360° tour, without breaking what already worked. I kept every brand rule in one CSS block at the end of app.css, referenced logos by stable file names, and branded the 360° tour with an overlay instead of editing the provider’s content.',
        },
      },
      {
        heading: { vi: 'Tính năng chính', en: 'Key features' },
        points: [
          {
            vi: 'Nhận diện: monogram chữ D ôm tòa tháp, đặt trên đóa sen và đường sóng nước; wordmark DULAND kiểu có chân; bảng màu navy, champagne và trắng.',
            en: 'Identity: a D monogram wrapping a tower, set on a lotus and a water line; a serif DULAND wordmark; a navy, champagne and white palette.',
          },
          {
            vi: 'Sáu biến thể logo SVG cho nền sáng, header tối, footer, hiệu ứng gradient, dải hoa văn và tour 360°.',
            en: 'Six SVG logo variants for light backgrounds, the dark header, the footer, a gradient animation, a repeating pattern strip and the 360° tour.',
          },
          {
            vi: 'Màn hình loading vẽ dần logo DuLand từ dữ liệu path SVG tự định nghĩa trong common.js.',
            en: 'A loading screen that draws the DuLand logo stroke by stroke from custom SVG path data in common.js.',
          },
          {
            vi: 'Cài được như ứng dụng web: web manifest, favicon nhiều kích thước, icon Apple touch và maskable.',
            en: 'Installable as a web app: a web manifest, a multi-size favicon, Apple touch and maskable icons.',
          },
        ],
      },
      {
        heading: { vi: 'Kiến trúc kỹ thuật', en: 'Technical architecture' },
        points: [
          {
            vi: 'Trang: HTML tĩnh với đường dẫn tương đối, không build, chạy được trên mọi host tĩnh.',
            en: 'Pages: static HTML with relative asset paths and no build step, so the site runs on any static host.',
          },
          {
            vi: 'Lớp thương hiệu: toàn bộ tùy biến DuLand nằm trong một khối CSS, dễ rà soát và thay đổi.',
            en: 'Brand layer: every DuLand rule lives in one CSS block, so the rebrand is easy to review and change.',
          },
          {
            vi: 'Tour 360°: giữ nguyên iframe của bên thứ ba, phủ lớp CSS và lớp làm mờ chỉnh theo từng breakpoint.',
            en: '360° tour: the third-party iframe stays untouched and is branded with a CSS overlay and blur layer tuned per breakpoint.',
          },
          {
            vi: 'Deploy: Vercel, subdomain duland.tranvandu.cv.',
            en: 'Deployment: Vercel, on the duland.tranvandu.cv subdomain.',
          },
        ],
      },
      {
        heading: { vi: 'Phần mình làm', en: 'My contributions' },
        points: [
          {
            vi: 'Thiết kế logo, wordmark, bảng màu và xuất sáu biến thể SVG.',
            en: 'Designed the logo, wordmark and colour palette, and exported the six SVG variants.',
          },
          {
            vi: 'Áp thương hiệu lên header, footer, màn hình loading và mọi trang con qua một lớp CSS riêng.',
            en: 'Applied the brand to the header, footer, loading screen and every sub-page through one isolated CSS layer.',
          },
          {
            vi: 'Viết animation loading vẽ logo bằng path SVG.',
            en: 'Built the loading animation that draws the logo from SVG paths.',
          },
          {
            vi: 'Sửa lỗi tải và điều hướng: hoãn tour 360° đến khi loader xong, cho logo quay về trang chủ, thêm cache-busting cho icon.',
            en: 'Fixed loading and navigation issues: delayed the 360° tour until the loader finished, linked the logo back to the home page and cache-busted the icons.',
          },
          {
            vi: 'Deploy lên Vercel và viết README mô tả bộ nhận diện, cấu trúc thư mục và quy ước commit.',
            en: 'Deployed the site to Vercel and documented the brand system, folder structure and commit conventions in the README.',
          },
        ],
      },
      {
        heading: { vi: 'Kết quả', en: 'Results' },
        points: [
          { vi: 'Website đang chạy tại duland.tranvandu.cv.', en: 'Live at duland.tranvandu.cv.' },
          {
            vi: 'Một bộ nhận diện thống nhất trên trang chủ, phân khu, tin tức, album và tour 360°.',
            en: 'One consistent identity across the home page, subdivisions, news, albums and the 360° tour.',
          },
          {
            vi: 'Cài được lên máy tính và điện thoại như một ứng dụng web có icon riêng.',
            en: 'Installable on desktop and mobile as a web app with its own icon.',
          },
        ],
      },
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', 'SVG', 'PWA', 'Git', 'Vercel'],
    image: '/assets/images/projects/duland/home.webp',
    gallery: [
      {
        src: '/assets/images/projects/duland/home.webp',
        caption: { vi: 'Trang chủ DuLand với logo mới', en: 'Homepage with the new DuLand Residences logo' },
      },
      {
        src: '/assets/images/projects/duland/subdivision.webp',
        caption: { vi: 'Trang phân khu Le Centre', en: 'Le Centre subdivision page' },
      },
      {
        src: '/assets/images/projects/duland/brand-section.webp',
        caption: {
          vi: 'Nội dung theo bảng màu navy & champagne',
          en: 'Rebranded navy and champagne content',
        },
      },
    ],
    metrics: [
      { vi: 'Bộ logo gốc với 6 biến thể SVG', en: 'Original logo system with six SVG variants' },
      { vi: 'Intro SVG vẽ logo từ path', en: 'SVG intro that draws the logo from path data' },
      { vi: 'Ứng dụng web cài được, chạy trên Vercel', en: 'Installable web app, live on Vercel' },
    ],
    pipeline: ['Brand system', 'SVG loader', 'CSS brand layer', '360° tour overlay', 'PWA + Vercel'],
    repoUrl: 'https://github.com/Zr1409/DuLand',
    liveUrl: 'https://duland.tranvandu.cv',
    stageBg: '#F3F1EA',
    stageInk: '#0F2A24',
  },
  {
    id: 'gh-worknest',
    slug: 'worknest',
    title: { vi: 'WorkNest — Sàn việc làm Freelance', en: 'WorkNest — Freelance Marketplace' },
    category: 'fullstack',
    status: 'Team leader, 2 people',
    year: '03/2025 – 06/2025',
    featured: true,
    summary: {
      vi: 'Sàn việc làm freelance: nhà tuyển dụng đăng việc, freelancer ứng tuyển, hai bên làm việc theo từng mốc (milestone) đến khi nghiệm thu rồi đánh giá nhau. Có ví điện tử nạp qua VNPay/MoMo, chat và gọi video thời gian thực, giao diện 5 ngôn ngữ. Xây bằng React và Spring Boot.',
      en: 'A freelance job marketplace where clients post jobs, freelancers apply, and both sides work through milestones until acceptance and then rate each other. It has a wallet topped up through VNPay/MoMo, real-time chat and video calls, and a UI in five languages. Built with React and Spring Boot.',
    },
    description: {
      vi: 'WorkNest gom cả vòng đời một công việc freelance vào một sản phẩm: đăng tin, ứng tuyển, phỏng vấn, làm dự án theo mốc, bàn giao, nghiệm thu và đánh giá hai chiều, cùng khu quản trị cho admin. Đây là dự án môn Công nghệ phần mềm, nhóm hai người do mình làm trưởng nhóm, gồm frontend React/TypeScript, REST API Spring Boot trên MySQL và một dịch vụ Flask tùy chọn để xác minh khuôn mặt.',
      en: 'WorkNest covers the whole life of a freelance job in one product: posting, applying, interviewing, milestone-based project work, delivery, acceptance and two-way reviews, plus an admin area. It is a Software Engineering course project for a two-person team I led, made up of a React/TypeScript frontend, a Spring Boot REST API on MySQL and an optional Flask service for face verification.',
    },
    details: [
      {
        heading: { vi: 'Vai trò, nhóm và thời gian', en: 'Role, team and timeline' },
        body: {
          vi: 'Trưởng nhóm, fullstack developer, thiết kế giao diện và cơ sở dữ liệu. Nhóm 2 người, 03/2025 – 06/2025. Bản demo chạy tại worknest.tranvandu.cv.',
          en: 'Team leader, fullstack developer, UI and database designer. Two-person team, 03/2025 – 06/2025. The demo runs at worknest.tranvandu.cv.',
        },
      },
      {
        heading: { vi: 'Vấn đề & Giải pháp', en: 'Problem & solution' },
        body: {
          vi: 'Thuê freelancer thường dừng ở bước ứng tuyển, còn phần làm việc, bàn giao và thanh toán diễn ra ở nơi khác nên khó theo dõi. WorkNest tiếp nối sau khi chọn người: đơn ứng tuyển được chấp nhận sẽ mở một không gian dự án có mốc, công việc, bàn giao và nghiệm thu; tiền đi qua ví trong hệ thống; hai bên đánh giá nhau khi hoàn thành.',
          en: 'Hiring a freelancer usually stops at the application, while the work, delivery and payment happen somewhere else and are hard to follow. WorkNest carries on after the hire: an accepted application opens a project workspace with milestones, tasks, deliverables and acceptance; money moves through an in-app wallet; and both sides review each other at the end.',
        },
      },
      {
        heading: { vi: 'Tính năng chính', en: 'Key features' },
        points: [
          {
            vi: 'Tài khoản: đăng ký, đăng nhập JWT (access + refresh token, thu hồi token khi đăng xuất), đăng nhập Google/GitHub OAuth2, xác thực hai lớp qua email, quên mật khẩu, chặn đăng nhập sai nhiều lần.',
            en: 'Accounts: registration, JWT sign-in (access and refresh tokens, revoked on logout), Google/GitHub OAuth2, email-based two-factor authentication, password reset and throttling of failed logins.',
          },
          {
            vi: 'Việc làm: đăng tin theo gói (Thường, Bạc, Vàng, Kim cương), tìm và lọc theo ngành, ngân sách, địa điểm; lưu tin; ứng tuyển kèm câu hỏi sàng lọc; duyệt ứng viên và hẹn phỏng vấn.',
            en: 'Jobs: posting through packages (Normal, Silver, Gold, Diamond), search and filters by field, budget and location, saved jobs, applications with screening questions, applicant review and interview appointments.',
          },
          {
            vi: 'Dự án: mốc, công việc, nộp và duyệt bàn giao, tạm dừng/tiếp tục, xin gia hạn, hủy, và đánh giá hai chiều khi hoàn thành.',
            en: 'Projects: milestones, tasks, deliverable submission and review, pause and resume, deadline extension requests, cancellation, and two-way reviews on completion.',
          },
          {
            vi: 'Thanh toán: ví điện tử, nạp tiền qua VNPay và MoMo (sandbox), lịch sử giao dịch.',
            en: 'Payments: an in-app wallet, top-ups through VNPay and MoMo (sandbox) and transaction history.',
          },
          {
            vi: 'Kết nối: chat và gọi video thời gian thực, thông báo, bảng tin cộng đồng (bài viết, thích, bình luận, theo dõi), chatbot hỏi đáp.',
            en: 'Communication: real-time chat and video calls, notifications, a community feed (posts, likes, comments, follows) and an FAQ chatbot.',
          },
          {
            vi: 'Quản trị: thống kê doanh thu, quản lý tài khoản, tin tuyển dụng, danh mục, kỹ năng, banner và báo cáo vi phạm.',
            en: 'Administration: revenue statistics and management of accounts, job posts, categories, skills, banners and abuse reports.',
          },
        ],
      },
      {
        heading: { vi: 'Hành trình người dùng', en: 'User journeys' },
        points: [
          {
            vi: 'Freelancer: tạo hồ sơ và CV → tìm việc → ứng tuyển → phỏng vấn → làm dự án theo mốc → bàn giao → nhận đánh giá.',
            en: 'Freelancer: build a profile and CV → find a job → apply → interview → work through milestones → deliver → get reviewed.',
          },
          {
            vi: 'Nhà tuyển dụng: nạp ví và mua gói → đăng việc → duyệt ứng viên → mở dự án → nghiệm thu từng mốc → đánh giá freelancer.',
            en: 'Client: top up the wallet and buy a package → post a job → review applicants → open the project → accept each milestone → review the freelancer.',
          },
        ],
      },
      {
        heading: { vi: 'Kiến trúc kỹ thuật', en: 'Technical architecture' },
        points: [
          {
            vi: 'Frontend: React 18, TypeScript, Vite, Tailwind CSS, Radix UI/shadcn và Ant Design; Axios gọi API, STOMP/SockJS cho chat, thông báo và gọi video; giao diện sáng/tối và 5 ngôn ngữ (Việt, Anh, Hàn, Nhật, Trung).',
            en: 'Frontend: React 18, TypeScript, Vite, Tailwind CSS, Radix UI/shadcn and Ant Design; Axios for API calls and STOMP over SockJS for chat, notifications and calls; light/dark themes and five languages (Vietnamese, English, Korean, Japanese, Chinese).',
          },
          {
            vi: 'Backend: Java 21, Spring Boot với khoảng 260 endpoint REST chia controller – service – repository, MapStruct, mọi phản hồi theo một khuôn chung; tài liệu API bằng OpenAPI.',
            en: 'Backend: Java 21 and Spring Boot with about 260 REST endpoints split into controllers, services and repositories, MapStruct mappers and one response envelope for every call, documented with OpenAPI.',
          },
          {
            vi: 'Bảo mật: Spring Security với JWT và OAuth2, kiểm tra quyền sở hữu cho mọi yêu cầu có id tài nguyên, giới hạn tần suất cho đăng nhập, OTP và thanh toán, mật khẩu băm BCrypt.',
            en: 'Security: Spring Security with JWT and OAuth2, ownership checks on every request that references a resource id, rate limits on login, OTP and payment endpoints, and BCrypt password hashing.',
          },
          {
            vi: 'Dữ liệu: MySQL 8 với 60 bảng, Spring Data JPA/Hibernate, schema quản lý bằng Flyway; ví và gói dịch vụ dùng khóa dòng trong transaction, callback thanh toán trùng lặp được xử lý an toàn.',
            en: 'Data: MySQL 8 with 60 tables, Spring Data JPA/Hibernate and Flyway migrations; wallet and package rows are locked inside transactions, and duplicate payment callbacks are handled safely.',
          },
          {
            vi: 'Tích hợp: VNPay, MoMo, Cloudinary, gửi email SMTP, Google/GitHub OAuth; dịch vụ Flask + OpenCV tùy chọn để xác minh khuôn mặt.',
            en: 'Integrations: VNPay, MoMo, Cloudinary, SMTP email and Google/GitHub OAuth, plus an optional Flask and OpenCV service for face verification.',
          },
        ],
      },
      {
        heading: { vi: 'Phần mình làm', en: 'My contributions' },
        points: [
          {
            vi: 'Làm trưởng nhóm hai người, chia việc frontend/backend và lên kế hoạch các mốc của dự án.',
            en: 'Led the two-person team, split the frontend and backend work and planned the project milestones.',
          },
          {
            vi: 'Thiết kế schema MySQL và ánh xạ JPA cho hồ sơ, việc làm, đơn ứng tuyển, dự án, ví và giao dịch.',
            en: 'Designed the MySQL schema and JPA mappings for profiles, jobs, applications, projects, wallets and transactions.',
          },
          {
            vi: 'Làm xác thực và phân quyền: JWT, OAuth2, xác thực hai lớp và kiểm tra quyền sở hữu dữ liệu.',
            en: 'Built authentication and authorization: JWT, OAuth2, two-factor sign-in and data ownership checks.',
          },
          {
            vi: 'Xây luồng việc làm và dự án theo mốc, ví điện tử với VNPay/MoMo, chat và thông báo thời gian thực.',
            en: 'Built the job and milestone project flows, the wallet with VNPay/MoMo, and real-time chat and notifications.',
          },
          {
            vi: 'Thiết kế giao diện và viết component React dùng lại cho freelancer, nhà tuyển dụng và admin.',
            en: 'Designed the interface and wrote reusable React components for freelancers, clients and admins.',
          },
        ],
      },
      {
        heading: { vi: 'Kết quả', en: 'Results' },
        points: [
          {
            vi: 'Hoàn thành vòng đầu-cuối: đăng việc, ứng tuyển, làm dự án theo mốc, nghiệm thu và đánh giá; bản demo chạy tại worknest.tranvandu.cv.',
            en: 'The full loop works end to end: post, apply, work through milestones, accept and review; the demo runs at worknest.tranvandu.cv.',
          },
          {
            vi: '191 test backend (JUnit 5, Mockito, test tích hợp MySQL) và test đơn vị cho frontend; mã nguồn công khai trên GitHub.',
            en: '191 backend tests (JUnit 5, Mockito, MySQL integration tests) plus frontend unit tests; the code is public on GitHub.',
          },
        ],
      },
    ],
    tags: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'JWT',
      'OAuth2',
      'JPA/Hibernate',
      'MySQL',
      'Flyway',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'WebSocket',
      'VNPay',
      'MoMo',
    ],
    image: '/assets/images/projects/worknest/home.webp',
    gallery: [
      {
        src: '/assets/images/projects/worknest/home.webp',
        caption: { vi: 'Trang chủ WorkNest: tìm người làm và gợi ý freelancer phù hợp', en: 'WorkNest homepage: find talent and suggested freelancers' },
      },
      {
        src: '/assets/images/projects/worknest/jobs.webp',
        caption: { vi: 'Danh sách việc làm với bộ lọc ngành, ngân sách và địa điểm', en: 'Job list with filters for field, budget and location' },
      },
      {
        src: '/assets/images/projects/worknest/job-detail.webp',
        caption: { vi: 'Chi tiết công việc: ngân sách, hạn ứng tuyển và kỹ năng yêu cầu', en: 'Job details: budget, deadline and required skills' },
      },
      {
        src: '/assets/images/projects/worknest/freelancers.webp',
        caption: { vi: 'Tìm freelancer theo kỹ năng, khu vực, đánh giá và mức giá', en: 'Freelancer search by skill, location, rating and rate' },
      },
      {
        src: '/assets/images/projects/worknest/companies.webp',
        caption: { vi: 'Danh sách nhà tuyển dụng và việc đang mở', en: 'Client directory with open jobs' },
      },
    ],
    metrics: [
      { vi: 'Khoảng 260 endpoint REST, 60 bảng MySQL', en: 'About 260 REST endpoints and 60 MySQL tables' },
      { vi: 'Ví điện tử với VNPay và MoMo', en: 'Wallet with VNPay and MoMo' },
      { vi: 'Giao diện 5 ngôn ngữ, sáng/tối', en: 'Five UI languages, light and dark themes' },
    ],
    pipeline: ['React + TypeScript', 'Spring Boot REST API', 'Spring Security, JWT, OAuth2', 'JPA/Hibernate + MySQL', 'WebSocket + VNPay/MoMo'],
    repoUrl: 'https://github.com/Zr1409/WorkNest',
    liveUrl: 'https://worknest.tranvandu.cv',
    stageBg: '#F3F1EA',
    stageInk: '#0F2A24',
  },
  {
    id: 'gh-booknest',
    slug: 'booknest',
    title: { vi: 'BookNest — Nhà sách trực tuyến', en: 'BookNest — Online Bookstore' },
    category: 'fullstack',
    status: 'Team leader, 2 people',
    year: '12/2024 – 02/2025',
    featured: true,
    summary: {
      vi: 'Nhà sách trực tuyến cho phép khách tìm sách, đặt hàng, thanh toán qua VNPay và nhận email xác nhận; phí giao hàng tính qua GHN và chatbot dùng Gemini để gợi ý sách.',
      en: 'An online bookstore where customers find books, place orders, pay through VNPay and receive confirmation emails, with GHN shipping fees and a Gemini-based chatbot for book suggestions.',
    },
    description: {
      vi: 'BookNest nối hành trình mua sách từ lúc tìm đến lúc đặt hàng, cùng khu quản trị cho cửa hàng. Đây là dự án nhóm hai người do mình làm trưởng nhóm, xây bằng Spring Boot và SQL Server; trang được render bằng Thymeleaf, các phần tương tác dùng AngularJS gọi REST API.',
      en: 'BookNest connects the book-buying journey from search to checkout, plus an administration area for the store. It is a two-person team project I led, built with Spring Boot and SQL Server; pages are rendered with Thymeleaf, and interactive parts use AngularJS calling REST endpoints.',
    },
    details: [
      {
        heading: { vi: 'Vai trò, nhóm và thời gian', en: 'Role, team and timeline' },
        body: {
          vi: 'Trưởng nhóm, fullstack developer, thiết kế giao diện và cơ sở dữ liệu. Nhóm 2 người, 12/2024 – 02/2025.',
          en: 'Team leader, fullstack developer, UI and database designer. Two-person team, 12/2024 – 02/2025.',
        },
      },
      {
        heading: { vi: 'Vấn đề & Giải pháp', en: 'Problem & solution' },
        body: {
          vi: 'Một nhà sách online cần hành trình liền mạch từ tìm sách đến nhận đơn, và cửa hàng cần quản lý sản phẩm, đơn hàng, đổi trả. BookNest gộp tìm kiếm, giỏ hàng, thanh toán, email đơn hàng và tính phí giao hàng vào một luồng, kèm khu quản trị và chatbot gợi ý sách.',
          en: 'An online bookstore needs a connected journey from finding a title to placing an order, and the store needs to manage products, orders and returns. BookNest puts search, cart, payment, order emails and shipping-fee calculation in one flow, alongside an admin area and a book-suggestion chatbot.',
        },
      },
      {
        heading: { vi: 'Tính năng chính', en: 'Key features' },
        points: [
          {
            vi: 'Tài khoản: đăng ký, đăng nhập bằng form hoặc Google (OAuth2), ghi nhớ đăng nhập, quên và đổi mật khẩu, sổ địa chỉ theo tỉnh/huyện/xã.',
            en: 'Accounts: registration, form or Google (OAuth2) sign-in, remember-me, password reset and change, and an address book by province, district and ward.',
          },
          {
            vi: 'Mua sắm: tìm và lọc sách theo danh mục, tác giả và giá; danh sách yêu thích; đánh giá sách; mã giảm giá.',
            en: 'Shopping: search and filter books by category, author and price; favourites; book reviews; discount codes.',
          },
          {
            vi: 'Đặt hàng: giỏ hàng, thanh toán online qua VNPay, email xác nhận đơn, phí giao hàng tính qua GHN API.',
            en: 'Ordering: cart, online payment through VNPay, order confirmation emails, and shipping fees calculated with the GHN API.',
          },
          {
            vi: 'Ví điện tử: khi đơn bị hủy, tiền được hoàn vào ví của khách và trừ khỏi ví của cửa hàng.',
            en: 'E-wallet: when an order is cancelled, the amount is refunded to the customer’s wallet and deducted from the store’s wallet.',
          },
          {
            vi: 'Quản trị: quản lý sách, danh mục, nhà xuất bản, đơn hàng, nhân viên, blog, duyệt đánh giá và liên hệ; thống kê doanh thu, đơn hàng và sách bán chạy.',
            en: 'Administration: books, categories, publishers, orders, staff and blog posts; moderation of reviews and contact messages; revenue, order and best-seller statistics.',
          },
          {
            vi: 'Chatbot gợi ý sách: gửi câu hỏi của khách tới Gemini API và trả lời trong trang.',
            en: 'Book-suggestion chatbot: sends the customer’s question to the Gemini API and shows the answer on the page.',
          },
        ],
      },
      {
        heading: { vi: 'Hành trình người dùng', en: 'User journeys' },
        points: [
          {
            vi: 'Khách hàng: tìm và lọc sách → thêm vào giỏ → chọn địa chỉ, xem phí giao hàng → thanh toán VNPay → nhận email xác nhận.',
            en: 'Customer: search and filter books → add to cart → choose an address and see the shipping fee → pay with VNPay → receive a confirmation email.',
          },
          {
            vi: 'Quản trị viên: quản lý sách và đơn hàng → xem thống kê doanh thu → xử lý hủy đơn và hoàn tiền vào ví.',
            en: 'Administrator: manage books and orders → review revenue statistics → handle cancellations and wallet refunds.',
          },
        ],
      },
      {
        heading: { vi: 'Kiến trúc kỹ thuật', en: 'Technical architecture' },
        points: [
          {
            vi: 'Giao diện: trang Thymeleaf render phía server, Bootstrap, và các module AngularJS gọi REST API cho giỏ hàng, thanh toán, địa chỉ và trang quản trị.',
            en: 'Interface: server-rendered Thymeleaf pages with Bootstrap, plus AngularJS modules that call REST endpoints for the cart, checkout, addresses and admin screens.',
          },
          {
            vi: 'Backend: Spring Boot gồm controller MVC cho trang, REST controller cho dữ liệu, tầng service và repository.',
            en: 'Backend: Spring Boot with MVC controllers for pages, REST controllers for data, and service and repository layers.',
          },
          {
            vi: 'Xác thực & phân quyền: Spring Security với đăng nhập form, remember-me, Google OAuth2, băm mật khẩu bằng BCrypt và ba vai trò USER, ADMIN, DIRECTOR.',
            en: 'Authentication and authorization: Spring Security with form login, remember-me, Google OAuth2, BCrypt password hashing and three roles: USER, ADMIN and DIRECTOR.',
          },
          {
            vi: 'Dữ liệu: SQL Server với Spring Data JPA/Hibernate.',
            en: 'Persistence: SQL Server with Spring Data JPA/Hibernate.',
          },
          {
            vi: 'Tích hợp: VNPay (thanh toán), GHN (phí giao hàng), Gemini API (chatbot), Spring Mail (email đơn hàng).',
            en: 'Integrations: VNPay for payments, GHN for shipping fees, the Gemini API for the chatbot, and Spring Mail for order emails.',
          },
          {
            vi: 'Đóng gói: Dockerfile build file JAR trên JDK 11.',
            en: 'Packaging: a Dockerfile that builds the JAR on JDK 11.',
          },
        ],
      },
      {
        heading: { vi: 'Phần mình làm', en: 'My contributions' },
        points: [
          { vi: 'Làm trưởng nhóm hai người.', en: 'Led the two-person team.' },
          {
            vi: 'Thiết kế cơ sở dữ liệu SQL Server cho sản phẩm, đơn hàng, đổi trả và ví.',
            en: 'Designed the SQL Server database for products, orders, returns and wallets.',
          },
          {
            vi: 'Phát triển tìm kiếm, giỏ hàng, thanh toán online và email xác nhận đơn.',
            en: 'Developed search, the cart, online checkout and order confirmation emails.',
          },
          {
            vi: 'Tích hợp GHN API để tính phí giao hàng và Gemini API cho chatbot gợi ý sách.',
            en: 'Integrated the GHN API for shipping fees and the Gemini API for the book-suggestion chatbot.',
          },
          {
            vi: 'Làm trang quản trị thống kê doanh thu, đổi trả và hoàn tiền vào ví điện tử; thiết kế giao diện người dùng.',
            en: 'Built the admin features for revenue statistics, returns and e-wallet refunds, and designed the user interface.',
          },
        ],
      },
      {
        heading: { vi: 'Kết quả', en: 'Results' },
        points: [
          {
            vi: 'Hoàn thành luồng mua hàng từ tìm sách, giỏ hàng, thanh toán VNPay đến email xác nhận.',
            en: 'The full purchase flow works, from search and cart through VNPay payment to the confirmation email.',
          },
          {
            vi: 'Khu quản trị có thống kê, xử lý hủy đơn và hoàn tiền vào ví.',
            en: 'The admin area covers statistics, order cancellation and wallet refunds.',
          },
          {
            vi: 'Mã nguồn công khai trên GitHub, kèm Dockerfile để build.',
            en: 'Source code is public on GitHub, with a Dockerfile for the build.',
          },
        ],
      },
    ],
    tags: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'JPA/Hibernate',
      'SQL Server',
      'Thymeleaf',
      'AngularJS',
      'Bootstrap',
      'VNPay',
      'GHN API',
      'Gemini API',
      'Docker',
    ],
    image: '/assets/images/projects/booknest/home.webp',
    gallery: [
      {
        src: '/assets/images/projects/booknest/home.webp',
        caption: { vi: 'Trang cửa hàng BookNest', en: 'BookNest storefront' },
      },
      {
        src: '/assets/images/projects/booknest/details.webp',
        caption: { vi: 'Chi tiết sách', en: 'Book details' },
      },
      { src: '/assets/images/projects/booknest/cart.webp', caption: { vi: 'Giỏ hàng', en: 'Shopping cart' } },
    ],
    metrics: [
      { vi: 'Thanh toán VNPay và email xác nhận đơn', en: 'VNPay payment and order confirmation emails' },
      { vi: 'Phí giao hàng GHN và chatbot Gemini', en: 'GHN shipping fees and a Gemini chatbot' },
      { vi: 'Hoàn tiền vào ví khi hủy đơn', en: 'Wallet refunds when an order is cancelled' },
    ],
    pipeline: ['Thymeleaf + AngularJS', 'Spring Boot MVC & REST', 'Spring Security + OAuth2', 'JPA/Hibernate + SQL Server', 'VNPay, GHN, Gemini'],
    repoUrl: 'https://github.com/Zr1409/Project_BookNest',
    stageBg: '#F3F1EA',
    stageInk: '#0F2A24',
  },
];

export default fullstackProjects;
