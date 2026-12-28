import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import type { InquiryPrefill } from './components/InquiryForm';
import { HomePage } from './pages/HomePage';
import { SEO_BY_ROUTE, getCategoryBySlug } from './content/siteContent';
import { DEFAULT_PRODUCTS } from './content/defaultCatalog';
import type { ProductItem } from './types';

const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ProductsPage = lazy(() =>
  import('./pages/ProductsPage').then((m) => ({ default: m.ProductsPage }))
);
const ManufacturingPage = lazy(() =>
  import('./pages/ManufacturingPage').then((m) => ({ default: m.ManufacturingPage }))
);
const CustomArtworkPage = lazy(() =>
  import('./pages/CustomArtworkPage').then((m) => ({ default: m.CustomArtworkPage }))
);
const OemPage = lazy(() =>
  import('./pages/OemPage').then((m) => ({ default: m.OemPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const PortalPage = lazy(() =>
  import('./pages/PortalPage').then((m) => ({ default: m.PortalPage }))
);

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

function getCanonicalBase(): string {
  const configured = (import.meta.env.VITE_SITE_URL as string | undefined)?.trim();
  if (configured && /^https?:\/\//i.test(configured)) {
    return configured.replace(/\/+$/, '');
  }
  return window.location.origin;
}

function updateDocumentMeta(path: string) {
  let meta = SEO_BY_ROUTE[path];
  if (!meta && path.startsWith('/products/')) {
    const slug = path.replace('/products/', '');
    const cat = getCategoryBySlug(slug);
    if (cat) {
      meta = {
        title: `${cat.title} | Authentic Singing Bowl Nepal`,
        description: cat.description,
      };
    }
  }
  if (!meta) meta = SEO_BY_ROUTE['/'];

  document.title = meta.title;
  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute('content', content);
  };
  setMeta('meta[name="description"]', meta.description);
  setMeta('meta[property="og:title"]', meta.title);
  setMeta('meta[property="og:description"]', meta.description);
  setMeta('meta[name="twitter:title"]', meta.title);
  setMeta('meta[name="twitter:description"]', meta.description);
  setMeta('meta[name="robots"]', path === '/portal' ? 'noindex, nofollow' : 'index, follow');

  const canonicalUrl = `${getCanonicalBase()}${path === '/' ? '/' : path}`;
  let ogUrlEl = document.querySelector('meta[property="og:url"]');
  if (!ogUrlEl) {
    ogUrlEl = document.createElement('meta');
    ogUrlEl.setAttribute('property', 'og:url');
    document.head.appendChild(ogUrlEl);
  }
  ogUrlEl.setAttribute('content', canonicalUrl);

  let canonicalEl = document.querySelector('link[rel="canonical"]');
  if (!canonicalEl) {
    canonicalEl = document.createElement('link');
    canonicalEl.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalEl);
  }
  canonicalEl.setAttribute('href', canonicalUrl);
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const [inquiryPrefill, setInquiryPrefill] = useState<InquiryPrefill | undefined>(undefined);
  // Seed immediately with the verified built-in catalog so static Vercel deployments
  // render instantaneously with zero 404s, then sync live updates when /api/products is present.
  const [products, setProducts] = useState<ProductItem[]>(DEFAULT_PRODUCTS);
  const [productsLoading] = useState(false);
  const [productsError] = useState('');

  const fetchProducts = useCallback(async () => {
    try {
      const res = await fetch('/api/products', {
        headers: { Accept: 'application/json' },
      });
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('application/json')) return;
      const data = await res.json();
      if (Array.isArray(data.products) && data.products.length > 0) {
        setProducts(data.products);
      }
    } catch {
      // Static hosting mode — built-in verified catalog remains active.
    }
  }, []);

  useEffect(() => {
    void fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
    updateDocumentMeta(currentPath);
  }, [currentPath]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((rawPath: string, prefill?: InquiryPrefill) => {
    const nextPath = normalizePath(rawPath);
    if (prefill) {
      setInquiryPrefill(prefill);
    } else if (nextPath !== '/contact') {
      setInquiryPrefill(undefined);
    }
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setCurrentPath(nextPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const renderPage = () => {
    if (currentPath === '/') {
      return <HomePage onNavigate={navigate} />;
    }
    if (currentPath === '/about') {
      return <AboutPage onNavigate={navigate} />;
    }
    if (currentPath === '/products') {
      return (
        <ProductsPage
          products={products}
          loading={productsLoading}
          error={productsError}
          onNavigate={navigate}
        />
      );
    }
    if (currentPath.startsWith('/products/')) {
      const slug = currentPath.replace('/products/', '');
      return (
        <ProductsPage
          products={products}
          loading={productsLoading}
          error={productsError}
          activeCategorySlug={slug}
          onNavigate={navigate}
        />
      );
    }
    if (currentPath === '/manufacturing') {
      return <ManufacturingPage onNavigate={navigate} />;
    }
    if (currentPath === '/custom-artwork') {
      return <CustomArtworkPage onNavigate={navigate} />;
    }
    if (currentPath === '/oem-private-label') {
      return <OemPage onNavigate={navigate} />;
    }
    if (currentPath === '/contact') {
      return <ContactPage prefill={inquiryPrefill} />;
    }
    if (currentPath === '/portal') {
      return <PortalPage onCatalogChanged={fetchProducts} />;
    }
    return <HomePage onNavigate={navigate} />;
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-white text-[#141926] overflow-x-clip">
      <Header currentPath={currentPath} onNavigate={navigate} />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="min-h-[60vh] flex items-center justify-center text-xs text-[#475066]">
              Loading page…
            </div>
          }
        >
          {renderPage()}
        </Suspense>
      </main>
      <Footer onNavigate={navigate} />
      <FloatingWhatsApp currentPath={currentPath} />
    </div>
  );
}
