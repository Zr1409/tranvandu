import { Navigate, useSearchParams } from 'react-router-dom';

/** /projects has no page of its own: it opens the projects section on the home page. */
export default function ProjectsPage() {
  const [params] = useSearchParams();
  const category = params.get('category');
  return <Navigate replace to={`/${category ? `?category=${encodeURIComponent(category)}` : ''}#projects`} />;
}
