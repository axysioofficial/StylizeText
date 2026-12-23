import FontGeneratorPage from '../components/FontGeneratorPage.jsx';
import { SEO_PAGES } from '../config/seoPages.js';

export default function LandingPageRoute({ pageKey }) {
  const page = SEO_PAGES[pageKey] || SEO_PAGES.home;
  return <FontGeneratorPage page={page} />;
}
