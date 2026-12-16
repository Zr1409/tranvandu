/**
 * Full-stack web projects (3): DuLand, TalentHub, BookNest.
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
    id: 'gh-talenthub',
    slug: 'talenthub',
    title: { vi: 'TalentHub — Nền tảng Freelancer', en: 'TalentHub — Freelancer Platform' },
    category: 'fullstack',
    status: 'Team leader, 2 people',
    year: '03/2025 – 06/2025',
    featured: true,
    summary: {
      vi: 'Nền tảng tuyển dụng hai phía: freelancer tạo hồ sơ và ứng tuyển, nhà tuyển dụng đăng việc, duyệt ứng viên, nhắn tin và hẹn phỏng vấn online. Xây bằng React và Spring Boot.',
      en: 'A two-sided hiring platform where freelancers build profiles and apply for jobs, and employers post jobs, review applicants, chat with them and schedule online interviews. Built with React and Spring Boot.',
    },
    description: {
      vi: 'TalentHub gom cả quy trình tuyển dụng của hai nhóm người dùng vào một sản phẩm: freelancer tìm việc và ứng tuyển, nhà tuyển dụng (client) đăng việc và chọn người. Đây là dự án nhóm hai người do mình làm trưởng nhóm, gồm frontend React/TypeScript và REST API Spring Boot dùng chung một cơ sở dữ liệu MySQL.',
      en: 'TalentHub brings the hiring workflow of two user groups into one product: freelancers find work and apply, while employers (clients) post jobs and choose candidates. It is a two-person team project I led, made up of a React/TypeScript frontend and a Spring Boot REST API backed by one MySQL database.',
    },
    details: [
      {
        heading: { vi: 'Vai trò, nhóm và thời gian', en: 'Role, team and timeline' },
        body: {
          vi: 'Trưởng nhóm, fullstack developer, thiết kế giao diện và cơ sở dữ liệu. Nhóm 2 người, 03/2025 – 06/2025.',
          en: 'Team leader, fullstack developer, UI and database designer. Two-person team, 03/2025 – 06/2025.',
        },
      },
      {
        heading: { vi: 'Vấn đề & Giải pháp', en: 'Problem & solution' },
        body: {
          vi: 'Freelancer và nhà tuyển dụng cần hai luồng khác nhau trong cùng một sản phẩm. TalentHub tách tài khoản theo vai trò, cho mỗi bên màn hình riêng, và nối hai bên qua đơn ứng tuyển, tin nhắn thời gian thực và lịch phỏng vấn có thông báo.',
          en: 'Freelancers and employers need different paths through the same product. TalentHub separates accounts by role, gives each side its own screens, and connects them through job applications, real-time chat and interview appointments with notifications.',
        },
      },
      {
        heading: { vi: 'Tính năng chính', en: 'Key features' },
        points: [
          {
            vi: 'Tài khoản: đăng ký, đăng nhập bằng JWT, đăng nhập OAuth2, đặt lại mật khẩu qua email và xác thực hai lớp bằng mã TOTP quét QR trong ứng dụng authenticator.',
            en: 'Accounts: registration, JWT sign-in, OAuth2 sign-in, password reset by email, and two-factor authentication with TOTP codes set up by scanning a QR code in an authenticator app.',
          },
          {
            vi: 'Freelancer: hồ sơ với học vấn, kinh nghiệm, kỹ năng, dự án và CV tải lên; tìm việc và ứng tuyển.',
            en: 'Freelancers: a profile with education, experience, skills, past projects and an uploaded CV; job search and applications.',
          },
          {
            vi: 'Nhà tuyển dụng: hồ sơ công ty, đăng việc theo danh mục và kỹ năng, duyệt đơn ứng tuyển, đặt lịch phỏng vấn kèm link họp.',
            en: 'Employers: a company profile, job posts tagged with a category and skills, application review, and interview appointments with a meeting link.',
          },
          {
            vi: 'Trao đổi: nhắn tin thời gian thực, trạng thái online và thông báo qua WebSocket (STOMP).',
            en: 'Communication: real-time messaging, online status and notifications over WebSocket (STOMP).',
          },
          {
            vi: 'Thanh toán và quản trị: mua gói dịch vụ qua VNPay, lịch sử giao dịch, thống kê doanh thu, xử lý tin tuyển dụng bị báo cáo.',
            en: 'Payments and administration: service packages paid through VNPay, transaction history, revenue statistics and handling of reported job posts.',
          },
          {
            vi: 'Chatbot hỗ trợ trả lời theo ý định (intent), so khớp câu hỏi với các câu mẫu lưu trong cơ sở dữ liệu.',
            en: 'A support chatbot that answers by intent, matching questions against training phrases stored in the database.',
          },
        ],
      },
      {
        heading: { vi: 'Hành trình người dùng', en: 'User journeys' },
        points: [
          {
            vi: 'Freelancer: tạo hồ sơ và tải CV → tìm việc → ứng tuyển → nhắn tin và phỏng vấn với nhà tuyển dụng.',
            en: 'Freelancer: create a profile and upload a CV → search for jobs → apply → chat and interview with the employer.',
          },
          {
            vi: 'Nhà tuyển dụng: đăng việc → xem và duyệt ứng viên → liên hệ → đặt lịch phỏng vấn online.',
            en: 'Employer: post a job → review and approve applicants → contact candidates → schedule an online interview.',
          },
        ],
      },
      {
        heading: { vi: 'Kiến trúc kỹ thuật', en: 'Technical architecture' },
        points: [
          {
            vi: 'Frontend: React 18, TypeScript, Vite, Tailwind CSS và Radix UI; gọi API bằng Axios, nhận tin nhắn qua STOMP/SockJS.',
            en: 'Frontend: React 18, TypeScript, Vite, Tailwind CSS and Radix UI; Axios for API calls and STOMP over SockJS for live messages.',
          },
          {
            vi: 'Backend: REST API Spring Boot chia controller – service – repository, tài liệu API bằng Swagger/OpenAPI.',
            en: 'Backend: a Spring Boot REST API split into controllers, services and repositories, documented with Swagger/OpenAPI.',
          },
          {
            vi: 'Xác thực & phân quyền: Spring Security, access token và refresh token JWT, băm mật khẩu bằng BCrypt, TOTP cho xác thực hai lớp, phân quyền theo vai trò.',
            en: 'Authentication and authorization: Spring Security with JWT access and refresh tokens, BCrypt password hashing, TOTP two-factor authentication and role-based access.',
          },
          {
            vi: 'Dữ liệu: MySQL với Spring Data JPA/Hibernate, quản lý thay đổi schema bằng Flyway.',
            en: 'Persistence: MySQL with Spring Data JPA/Hibernate, with schema changes managed by Flyway migrations.',
          },
          {
            vi: 'Tích hợp: VNPay (thanh toán), Cloudinary (ảnh và PDF), gửi email bằng Spring Mail.',
            en: 'Integrations: VNPay for payments, Cloudinary for images and PDFs, and Spring Mail for email.',
          },
        ],
      },
      {
        heading: { vi: 'Phần mình làm', en: 'My contributions' },
        points: [
          {
            vi: 'Làm trưởng nhóm hai người và chia việc giữa frontend và backend.',
            en: 'Led the two-person team and split the work between frontend and backend.',
          },
          {
            vi: 'Thiết kế schema MySQL và ánh xạ JPA/Hibernate cho hồ sơ, việc làm, đơn ứng tuyển và giao dịch.',
            en: 'Designed the MySQL schema and the JPA/Hibernate mappings for profiles, jobs, applications and transactions.',
          },
          {
            vi: 'Làm đăng ký, phân quyền theo vai trò và xác thực hai lớp với Spring Security.',
            en: 'Implemented registration, role-based access and two-factor authentication with Spring Security.',
          },
          {
            vi: 'Xây tìm việc theo kỹ năng, danh mục, mức lương và địa điểm, cùng quản lý ứng tuyển, nhắn tin và phỏng vấn online.',
            en: 'Built job search by skills, category, salary and location, plus application management, messaging and online interviews.',
          },
          {
            vi: 'Thiết kế giao diện và viết component React dùng lại cho cả hai vai trò.',
            en: 'Designed the interface and wrote reusable React components for both user roles.',
          },
        ],
      },
      {
        heading: { vi: 'Kết quả', en: 'Results' },
        points: [
          {
            vi: 'Hoàn thành hai luồng tuyển dụng đầu-cuối: freelancer ứng tuyển và nhà tuyển dụng duyệt, liên hệ, hẹn phỏng vấn.',
            en: 'Both end-to-end hiring flows are in place: freelancers apply, and employers review, contact and schedule interviews.',
          },
          {
            vi: 'Mã nguồn frontend và backend công khai trên GitHub, kèm test JUnit cho một số service và controller.',
            en: 'Frontend and backend code is public on GitHub, with JUnit tests for several services and a controller.',
          },
        ],
      },
    ],
    tags: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'JWT',
      'JPA/Hibernate',
      'MySQL',
      'Flyway',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'WebSocket',
      'VNPay',
      'Maven',
    ],
    image: '/assets/images/projects/talenthub/home.webp',
    gallery: [
      {
        src: '/assets/images/projects/talenthub/home.webp',
        caption: { vi: 'Trang chủ TalentHub', en: 'TalentHub homepage' },
      },
      {
        src: '/assets/images/projects/talenthub/about.webp',
        caption: { vi: 'Giới thiệu nền tảng', en: 'About the platform' },
      },
      {
        src: '/assets/images/projects/talenthub/platform-features.webp',
        caption: { vi: 'Tính năng nền tảng', en: 'Platform features' },
      },
    ],
    metrics: [
      { vi: 'Hai vai trò: freelancer và nhà tuyển dụng', en: 'Two roles: freelancers and employers' },
      { vi: 'JWT, BCrypt và xác thực hai lớp TOTP', en: 'JWT, BCrypt and TOTP two-factor authentication' },
      { vi: 'Nhắn tin và thông báo qua WebSocket', en: 'Real-time chat and notifications over WebSocket' },
    ],
    pipeline: ['React + TypeScript', 'Spring Boot REST API', 'Spring Security, JWT, TOTP', 'JPA/Hibernate + MySQL', 'WebSocket + VNPay'],
    repoUrl: 'https://github.com/Zr1409/TalentHub_Freelancer_Platform',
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
