import { useLanguage } from '../i18n/LanguageContext.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import HeroSection from '../sections/HeroSection.jsx';
import SkillsBand from '../sections/SkillsBand.jsx';
import AboutSection from '../sections/AboutSection.jsx';
import ExpertiseSection from '../sections/ExpertiseSection.jsx';
import ProjectsSection from '../sections/ProjectsSection.jsx';
import CertificatesSection from '../sections/CertificatesSection.jsx';
import ProcessSection from '../sections/ProcessSection.jsx';
import FaqSection from '../sections/FaqSection.jsx';
import ContactSection from '../sections/ContactSection.jsx';

export default function HomePage() {
  const { t } = useLanguage();
  usePageMeta(
    'Trần Văn Đủ — Fullstack Developer | Java Spring Boot & React',
    t({
      vi: 'Portfolio của Trần Văn Đủ — Fullstack Developer: Java Spring Boot, React, MySQL/SQL Server. Dự án, Logo, UX/UI và Tools.',
      en: 'Portfolio of Tran Van Du — Fullstack Developer: Java Spring Boot, React, MySQL/SQL Server. Projects, logos, UX/UI and tools.',
    }),
  );

  return (
    <main id="main-content">
      <HeroSection />
      <SkillsBand />
      <AboutSection />
      <ExpertiseSection />
      <ProjectsSection />
      <CertificatesSection />
      <ProcessSection />
      <FaqSection />
      <ContactSection />
    </main>
  );
}
