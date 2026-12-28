import { ArrowUpRight } from 'lucide-react';
import { BRAND, CATEGORIES, buildWhatsAppLink } from '../content/siteContent';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#1E2A5A] text-white">
      <div className="h-[2px] bg-[#C8102E] w-full" aria-hidden="true" />
      <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="font-serif-display text-2xl font-semibold text-white tracking-tight block mb-4"
            >
              {BRAND.name}
            </a>
            <p className="text-sm leading-relaxed text-[#D7DCEB] mb-6 max-w-xs">
              Direct singing bowl manufacturer and international wholesale exporter in Nepal.
              Handmade and machine-made production, custom artwork by our in-house artist,
              engraving, and OEM services.
            </p>
            <p className="text-xs text-[#B7C0DA]">
              Location: {BRAND.location}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-wider uppercase text-[#C49B4E] mb-5">
              Navigation
            </h3>
            <ul className="space-y-3 text-sm text-[#D7DCEB]">
              {[
                { label: 'Home', path: '/' },
                { label: 'About Us', path: '/about' },
                { label: 'Products', path: '/products' },
                { label: 'Manufacturing', path: '/manufacturing' },
                { label: 'Custom Artwork', path: '/custom-artwork' },
                { label: 'OEM & Private Label', path: '/oem-private-label' },
                { label: 'Contact & Wholesale Inquiry', path: '/contact' },
              ].map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => handleLink(e, item.path)}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-wider uppercase text-[#C49B4E] mb-5">
              Collections
            </h3>
            <ul className="space-y-3 text-sm text-[#D7DCEB]">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <a
                    href={`/products/${cat.slug}`}
                    onClick={(e) => handleLink(e, `/products/${cat.slug}`)}
                    className="hover:text-white transition-colors"
                  >
                    {cat.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-wider uppercase text-[#C49B4E] mb-5">
              Direct Contact
            </h3>
            <div className="space-y-4 text-sm text-[#D7DCEB]">
              <div>
                <p className="text-xs text-[#B7C0DA] mb-1">WhatsApp Wholesale Desk</p>
                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-white hover:text-[#C49B4E] transition-colors tabular-nums"
                >
                  <span>{BRAND.whatsappNumber}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
              <div>
                <p className="text-xs text-[#B7C0DA] mb-1">Instagram</p>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-white hover:text-[#C49B4E] transition-colors"
                >
                  <span>{BRAND.instagramHandle}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="px-5 py-2.5 text-xs font-medium text-[#1E2A5A] bg-white hover:bg-[#F8F6F0] transition-colors rounded-sm whitespace-nowrap cursor-pointer"
                >
                  Request Wholesale Quote
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#B7C0DA]">
          <p>
            © {new Date().getFullYear()} {BRAND.name}. Direct Manufacturer & Exporter · Nepal.
          </p>
          <a
            href="/portal"
            onClick={(e) => handleLink(e, '/portal')}
            className="hover:text-white transition-colors"
          >
            Owner Portal
          </a>
        </div>
      </div>
    </footer>
  );
}
