import { useEffect } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';

export function useDocumentTitle(pageTitle?: string) {
  useEffect(() => {
    document.title = pageTitle
      ? `${pageTitle} | ${SITE_CONFIG.brandName}`
      : `${SITE_CONFIG.brandName} — Your Journey, Our Responsibility`;
  }, [pageTitle]);
}
