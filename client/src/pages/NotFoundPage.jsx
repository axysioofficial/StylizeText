import { Link } from 'react-router-dom';
import PageLayout from '../components/PageLayout.jsx';

export default function NotFoundPage() {
  return (
    <PageLayout
      path="/404"
      navLabel="Page Not Found"
      title="Page Not Found | StylizeText"
      description="The page you are looking for does not exist. Head back to the StylizeText fancy text generator."
      badge="Error 404"
      h1Start="This page"
      h1Accent="doesn’t exist"
      subtitle="The link may be broken or the page may have moved."
      noindex
    >
      <div className="text-center">
        <Link
          to="/"
          className="inline-flex rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] px-6 py-3 text-[14px] font-semibold text-white"
        >
          Go to the font generator
        </Link>
      </div>
    </PageLayout>
  );
}
