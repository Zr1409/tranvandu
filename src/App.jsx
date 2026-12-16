import { Route, Routes } from 'react-router-dom';
import SiteLayout from './components/layout/SiteLayout.jsx';
import HomePage from './pages/HomePage.jsx';
import ProjectsPage from './pages/ProjectsPage.jsx';
import ProjectDetailPage from './pages/ProjectDetailPage.jsx';
import ToolsPage from './pages/ToolsPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

/**
 * Routes
 *  /                 Home (hero, skills, about, expertise, projects, certificates, process, FAQ, contact)
 *  /projects         All personal projects (Logo, Full-stack, UX/UI)
 *  /projects/:slug   Project detail
 *  /tools            Tools hub (each tool opens at /tools/:slug, served by the standalone tool pages)
 *  /contact          Contact
 */
export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="projects/:slug" element={<ProjectDetailPage />} />
        <Route path="tools" element={<ToolsPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
