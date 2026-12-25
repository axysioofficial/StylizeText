import Seo from './Seo.jsx';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildOrganizationSchema,
  buildWebAppSchema,
  buildWebSiteSchema,
} from '../config/seoPages.js';

export default function SeoHead({ page }) {
  const schemas = [
    buildWebAppSchema(page),
    buildFaqSchema(page.faqs),
    buildBreadcrumbSchema(page),
  ];
  if (page.path === '/') schemas.unshift(buildOrganizationSchema(), buildWebSiteSchema());

  return (
    <Seo
      path={page.path}
      title={page.title}
      description={page.description}
      keywords={page.keywords}
      schemas={schemas}
    />
  );
}
