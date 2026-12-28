import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import type { InquiryPrefill } from './components/InquiryForm';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProductsPage } from './pages/ProductsPage';
import { ManufacturingPage } from './pages/ManufacturingPage';
import { CustomArtworkPage } from './pages/CustomArtworkPage';
import { OemPage } from './pages/OemPage';
import { ContactPage } from './pages/ContactPage';
import { PortalPage } from './pages/PortalPage';
import { SEO_BY_ROUTE, getCategoryBySlug } from './data/siteContent';
import type { ProductItem } from './types';

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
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
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const [inquiryPrefill, setInquiryPrefill] = useState<InquiryPrefill | undefined>(undefined);
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [productsError, setProductsError] = useState('');

  const fetchProducts = useCallback(async () => {
    setProductsLoading(true);
    setProductsError('');
    try {
      const res = await fetch('/api/products');
      if (!res.ok) throw new Error('Catalog fetch failed');
      const data = await res.json();
      setProducts(Array.isArray(data.products) ? data.products : []);
    } catch {
      setProductsError('Unable to load the product catalog right now.');
    } finally {
      setProductsLoading(false);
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
    <div className="min-h-screen flex flex-col bg-white text-[#141926]">
      <Header currentPath={currentPath} onNavigate={navigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={navigate} />
      <FloatingWhatsApp currentPath={currentPath} />
    </div>
  );
}
