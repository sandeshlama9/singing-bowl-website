import { useCallback, useEffect, useState } from 'react';
import { Download, LogOut, Plus, Trash2, AlertCircle, CheckCircle2 } from 'lucide-react';
import { CATEGORIES, MEDIA } from '../content/siteContent';
import type { AdminInquiryRecord, ProductCategory, ProductItem } from '../types';

interface PortalPageProps {
  onCatalogChanged: () => void;
}

const IMAGE_PRESETS = [
  { label: 'Hero Collection', url: MEDIA.hero },
  { label: 'Handmade Workshop Forging', url: MEDIA.handmade },
  { label: 'Handmade Trio Gallery', url: MEDIA.handmadeGallery },
  { label: 'Machine Production Floor', url: MEDIA.machine },
  { label: 'Machine Finishes Trio', url: MEDIA.machineGallery },
  { label: 'In-House Artist Sketch Desk', url: MEDIA.artistSketch },
  { label: 'Himalayan & Navy Artwork Basin', url: MEDIA.artworkMountain },
  { label: 'Lotus & Mandala Artwork Bowl', url: MEDIA.customArt },
  { label: 'Precision Engraving Machine', url: MEDIA.engraving },
  { label: 'Engraved Private-Label Crest', url: MEDIA.engravingLogo },
  { label: 'Chakra Set & Bronze Gong', url: MEDIA.chakraGong },
  { label: 'Oversized Studio Bowl', url: MEDIA.specialtyBowl },
];

export function PortalPage({ onCatalogChanged }: PortalPageProps) {
  const [authStatus, setAuthStatus] = useState<{
    loaded: boolean;
    configured: boolean;
    isEnvManaged: boolean;
    authenticated: boolean;
    apiUnavailable: boolean;
  }>({
    loaded: false,
    configured: false,
    isEnvManaged: false,
    authenticated: false,
    apiUnavailable: false,
  });

  // Session token stored strictly in React memory
  const [token, setToken] = useState<string | null>(null);
  const [passcode, setPasscode] = useState('');
  const [confirmPasscode, setConfirmPasscode] = useState('');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  const [activeTab, setActiveTab] = useState<'inquiries' | 'catalog'>('inquiries');
  const [inquiries, setInquiries] = useState<AdminInquiryRecord[]>([]);
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [portalNotice, setPortalNotice] = useState('');
  const [portalError, setPortalError] = useState('');

  // New Product form
  const [prodName, setProdName] = useState('');
  const [prodCategory, setProdCategory] = useState<ProductCategory>('handmade-singing-bowls');
  const [prodDesc, setProdDesc] = useState('');
  const [prodMethod, setProdMethod] = useState('Handmade');
  const [prodSize, setProdSize] = useState('Multiple diameters available upon inquiry');
  const [prodCustom, setProdCustom] = useState('Custom engraving, artwork, and private labeling');
  const [prodImage, setProdImage] = useState(MEDIA.handmade);
  const [prodFinishes, setProdFinishes] = useState('Antique Patina, Natural Forged');

  const checkStatus = useCallback(async (currentToken: string | null) => {
    try {
      const res = await fetch('/api/auth/status', {
        headers: currentToken
          ? { Authorization: `Bearer ${currentToken}`, Accept: 'application/json' }
          : { Accept: 'application/json' },
      });
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('application/json')) {
        setAuthStatus({
          loaded: true,
          configured: false,
          isEnvManaged: false,
          authenticated: false,
          apiUnavailable: true,
        });
        return;
      }
      const data = await res.json();
      setAuthStatus({
        loaded: true,
        configured: Boolean(data.configured),
        isEnvManaged: Boolean(data.isEnvManaged),
        authenticated: Boolean(data.authenticated),
        apiUnavailable: false,
      });
    } catch {
      setAuthStatus({
        loaded: true,
        configured: false,
        isEnvManaged: false,
        authenticated: false,
        apiUnavailable: true,
      });
    }
  }, []);

  const loadData = useCallback(async (bearer: string) => {
    setPortalError('');
    try {
      const [inqRes, prodRes] = await Promise.all([
        fetch('/api/admin/inquiries', {
          headers: { Authorization: `Bearer ${bearer}` },
        }),
        fetch('/api/products'),
      ]);

      if (inqRes.status === 401) {
        setToken(null);
        setAuthStatus((prev) => ({ ...prev, authenticated: false }));
        return;
      }

      const inqData = await inqRes.json();
      const prodData = await prodRes.json();
      setInquiries(Array.isArray(inqData.inquiries) ? inqData.inquiries : []);
      setProducts(Array.isArray(prodData.products) ? prodData.products : []);
    } catch {
      setPortalError('Unable to load portal data.');
    }
  }, []);

  useEffect(() => {
    void checkStatus(token);
  }, [checkStatus, token]);

  useEffect(() => {
    if (token && authStatus.authenticated) {
      void loadData(token);
    }
  }, [token, authStatus.authenticated, loadData]);

  const handleSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (passcode.length < 8) {
      setAuthError('Passcode must be at least 8 characters.');
      return;
    }
    if (passcode !== confirmPasscode) {
      setAuthError('Passcodes do not match.');
      return;
    }
    setAuthBusy(true);
    try {
      const res = await fetch('/api/auth/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Could not initialize owner passcode.');
        return;
      }
      setPasscode('');
      setConfirmPasscode('');
      setToken(data.token);
      setAuthStatus({
        loaded: true,
        configured: true,
        isEnvManaged: false,
        authenticated: true,
        apiUnavailable: false,
      });
    } catch {
      setAuthError('Network error while setting passcode.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthBusy(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Invalid passcode.');
        return;
      }
      setPasscode('');
      setToken(data.token);
      setAuthStatus((prev) => ({ ...prev, authenticated: true }));
    } catch {
      setAuthError('Network error while signing in.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogout = async () => {
    if (token) {
      await fetch('/api/auth/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
    }
    setToken(null);
    setInquiries([]);
    setAuthStatus((prev) => ({ ...prev, authenticated: false }));
  };

  const handleStatusChange = async (id: string, status: AdminInquiryRecord['status']) => {
    if (!token) return;
    setPortalNotice('');
    try {
      const res = await fetch(`/api/admin/inquiries/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        setInquiries((prev) => prev.map((inq) => (inq.id === id ? { ...inq, status } : inq)));
        setPortalNotice(`Updated inquiry ${id} to ${status}.`);
      }
    } catch {
      setPortalError('Could not update inquiry status.');
    }
  };

  const handleDownloadArtwork = async (inq: AdminInquiryRecord) => {
    if (!token || !inq.hasArtwork) return;
    try {
      const res = await fetch(`/api/admin/inquiries/${encodeURIComponent(inq.id)}/artwork`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        setPortalError('Could not download reference artwork.');
        return;
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = inq.artworkFileName || `${inq.id}-artwork`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch {
      setPortalError('Download failed.');
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setPortalError('');
    setPortalNotice('');

    if (!prodName.trim() || !prodDesc.trim()) {
      setPortalError('Product name and short description are required.');
      return;
    }

    try {
      const res = await fetch('/api/admin/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: prodName.trim(),
          category: prodCategory,
          shortDescription: prodDesc.trim(),
          manufacturingType: prodMethod.trim(),
          sizeWeightNote: prodSize.trim(),
          customizationAvailability: prodCustom.trim(),
          image: prodImage,
          finishes: prodFinishes
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setPortalError(data.error || 'Could not add product.');
        return;
      }
      setProducts((prev) => [data.product, ...prev]);
      setProdName('');
      setProdDesc('');
      setPortalNotice(`Added "${data.product.name}" to the live catalog.`);
      onCatalogChanged();
    } catch {
      setPortalError('Network error while adding product.');
    }
  };

  const handleDeleteProduct = async (id: string, name: string) => {
    if (!token) return;
    setPortalError('');
    setPortalNotice('');
    try {
      const res = await fetch(`/api/admin/products/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setProducts((prev) => prev.filter((p) => p.id !== id));
        setPortalNotice(`Removed "${name}" from the catalog.`);
        onCatalogChanged();
      }
    } catch {
      setPortalError('Could not remove product.');
    }
  };

  const inputClass =
    'w-full px-3.5 py-2.5 min-h-[44px] text-base md:text-sm bg-white border border-[#D8D1C2] text-[#141926] rounded-sm focus:border-[#1E2A5A]';

  if (!authStatus.loaded) {
    return (
      <div className="max-w-[1320px] mx-auto px-5 md:px-8 py-24 text-center text-sm text-[#475066]">
        Loading Owner Portal…
      </div>
    );
  }

  if (authStatus.apiUnavailable) {
    return (
      <div className="bg-[#F8F6F0] py-20 md:py-28 min-h-[60vh]">
        <div className="max-w-lg mx-auto px-5">
          <div className="bg-white border border-[#E5E0D5] p-8 md:p-10">
            <div className="w-8 h-[2px] bg-[#C8102E] mb-4" aria-hidden="true" />
            <h1 className="font-serif-display text-3xl font-semibold text-[#1E2A5A] mb-3">
              Owner Portal Requires Server Backend
            </h1>
            <p className="text-sm text-[#475066] leading-relaxed">
              This deployment is running as a static site, so the live Owner Portal backend API
              (<code>server.ts</code>) is not active here. Product catalog updates can be edited
              directly in <code>src/content/defaultCatalog.ts</code> before redeploying, or run on a
              persistent Node.js host with <code>npm start</code>.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (!authStatus.authenticated) {
    return (
      <div className="bg-[#F8F6F0] py-20 md:py-28 min-h-[70vh]">
        <div className="max-w-md mx-auto px-5">
          <div className="bg-white border border-[#E5E0D5] p-8 md:p-10">
            <div className="w-8 h-[2px] bg-[#C8102E] mb-4" aria-hidden="true" />
            <h1 className="font-serif-display text-3xl font-semibold text-[#1E2A5A] mb-2">
              {authStatus.configured ? 'Owner Portal Sign In' : 'Initial Owner Setup'}
            </h1>
            <p className="text-sm text-[#475066] leading-relaxed mb-6">
              {authStatus.configured
                ? 'Sign in to review wholesale inquiries, download artwork references, and manage the product catalog.'
                : 'Claim the Owner Portal by setting a passcode (at least 8 characters). This setup locks permanently after saving, or you can configure ADMIN_PASSCODE on the server.'}
            </p>

            {authError && (
              <div className="flex items-start gap-2 p-3 mb-5 bg-[#F8F6F0] border border-[#C8102E]/40 text-xs text-[#8F0C22]">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{authError}</span>
              </div>
            )}

            <form
              onSubmit={authStatus.configured ? handleLogin : handleSetup}
              className="space-y-4"
            >
              <div>
                <label htmlFor="portal-passcode" className="block text-xs font-semibold text-[#1E2A5A] mb-1.5">
                  {authStatus.configured ? 'Owner Passcode' : 'Create Passcode'}
                </label>
                <input
                  id="portal-passcode"
                  type="password"
                  required
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  className={inputClass}
                  autoComplete={authStatus.configured ? 'current-password' : 'new-password'}
                />
              </div>

              {!authStatus.configured && (
                <div>
                  <label htmlFor="portal-confirm" className="block text-xs font-semibold text-[#1E2A5A] mb-1.5">
                    Confirm Passcode
                  </label>
                  <input
                    id="portal-confirm"
                    type="password"
                    required
                    value={confirmPasscode}
                    onChange={(e) => setConfirmPasscode(e.target.value)}
                    className={inputClass}
                    autoComplete="new-password"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={authBusy}
                className="w-full py-3 px-4 text-sm font-medium text-white bg-[#1E2A5A] hover:bg-[#141D40] disabled:opacity-60 rounded-sm transition-colors cursor-pointer"
              >
                {authBusy
                  ? 'Please wait…'
                  : authStatus.configured
                  ? 'Sign In'
                  : 'Set Passcode & Open Portal'}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-[75vh] py-14 md:py-20">
      <div className="max-w-[1320px] mx-auto px-5 md:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E5E0D5] mb-8">
          <div>
            <p className="text-xs font-semibold tracking-wider uppercase text-[#A67C37] mb-2">
              Catalog &amp; Inquiry Management
            </p>
            <h1 className="font-serif-display text-4xl font-semibold text-[#1E2A5A]">
              Owner Portal
            </h1>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#1E2A5A] border border-[#D8D1C2] hover:border-[#1E2A5A] rounded-sm self-start sm:self-auto cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 mb-8">
          <button
            type="button"
            onClick={() => setActiveTab('inquiries')}
            className={`px-5 py-2.5 text-xs font-medium rounded-sm cursor-pointer ${
              activeTab === 'inquiries'
                ? 'bg-[#1E2A5A] text-white'
                : 'bg-[#F8F6F0] text-[#475066] hover:text-[#1E2A5A]'
            }`}
          >
            Wholesale Inquiries ({inquiries.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('catalog')}
            className={`px-5 py-2.5 text-xs font-medium rounded-sm cursor-pointer ${
              activeTab === 'catalog'
                ? 'bg-[#1E2A5A] text-white'
                : 'bg-[#F8F6F0] text-[#475066] hover:text-[#1E2A5A]'
            }`}
          >
            Manage Catalog ({products.length})
          </button>
        </div>

        {portalNotice && (
          <div className="flex items-center gap-2 p-3.5 mb-6 bg-[#F8F6F0] border border-[#1E2A5A]/30 text-xs text-[#1E2A5A]">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{portalNotice}</span>
          </div>
        )}
        {portalError && (
          <div className="flex items-center gap-2 p-3.5 mb-6 bg-white border border-[#C8102E]/40 text-xs text-[#8F0C22]">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{portalError}</span>
          </div>
        )}

        {activeTab === 'inquiries' ? (
          inquiries.length === 0 ? (
            <div className="p-12 border border-[#E5E0D5] bg-[#F8F6F0] text-center text-sm text-[#475066]">
              No wholesale inquiries submitted yet. New submissions from the Contact page will
              appear here automatically.
            </div>
          ) : (
            <div className="space-y-5">
              {inquiries.map((inq) => (
                <article key={inq.id} className="border border-[#E5E0D5] bg-white p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4 pb-4 mb-4 border-b border-[#F0ECE1]">
                    <div>
                      <p className="text-xs font-semibold text-[#C8102E] tabular-nums mb-1">
                        {inq.id} · {new Date(inq.createdAt).toLocaleString()}
                      </p>
                      <h2 className="font-serif-display text-2xl font-semibold text-[#1E2A5A]">
                        {inq.companyName} — {inq.fullName}
                      </h2>
                      <p className="text-xs text-[#475066] mt-1">
                        {inq.country} · {inq.email} · WhatsApp: {inq.whatsappNumber}
                      </p>
                    </div>
                    <select
                      aria-label={`Status for ${inq.id}`}
                      value={inq.status}
                      onChange={(e) =>
                        handleStatusChange(inq.id, e.target.value as AdminInquiryRecord['status'])
                      }
                      className="px-3 py-1.5 text-xs font-medium border border-[#D8D1C2] rounded-sm bg-[#F8F6F0] text-[#1E2A5A]"
                    >
                      <option value="New">New</option>
                      <option value="In Review">In Review</option>
                      <option value="Quoted">Quoted</option>
                      <option value="Archived">Archived</option>
                    </select>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs mb-4">
                    <div>
                      <dt className="text-[#475066]">Product Interest</dt>
                      <dd className="text-[#141926] font-medium mt-0.5">{inq.productInterest}</dd>
                    </div>
                    <div>
                      <dt className="text-[#475066]">Method</dt>
                      <dd className="text-[#141926] font-medium mt-0.5">
                        {inq.manufacturingPreference}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#475066]">Quantity</dt>
                      <dd className="text-[#141926] font-medium mt-0.5">{inq.orderQuantity}</dd>
                    </div>
                    <div>
                      <dt className="text-[#475066]">Customization</dt>
                      <dd className="text-[#141926] font-medium mt-0.5">
                        Artwork: {inq.customArtworkRequired} · Engraving: {inq.logoOrEngravingRequired}
                      </dd>
                    </div>
                  </dl>

                  <p className="text-sm text-[#475066] leading-relaxed bg-[#F8F6F0] p-4 mb-4">
                    {inq.message}
                  </p>

                  {inq.hasArtwork && (
                    <button
                      type="button"
                      onClick={() => handleDownloadArtwork(inq)}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#1E2A5A] border border-[#1E2A5A] hover:bg-[#1E2A5A] hover:text-white rounded-sm transition-colors cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download Artwork ({inq.artworkFileName})</span>
                    </button>
                  )}
                </article>
              ))}
            </div>
          )
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Add Product Form */}
            <form
              onSubmit={handleAddProduct}
              className="lg:col-span-5 bg-[#F8F6F0] border border-[#E5E0D5] p-6 space-y-4"
            >
              <h2 className="font-serif-display text-2xl font-semibold text-[#1E2A5A]">
                Add New Catalog Item
              </h2>
              <div>
                <label className="block text-xs font-semibold text-[#1E2A5A] mb-1">
                  Product Name *
                </label>
                <input
                  type="text"
                  required
                  value={prodName}
                  onChange={(e) => setProdName(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1E2A5A] mb-1">Category *</label>
                <select
                  value={prodCategory}
                  onChange={(e) => setProdCategory(e.target.value as ProductCategory)}
                  className={inputClass}
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1E2A5A] mb-1">
                  Manufacturing Type *
                </label>
                <input
                  type="text"
                  required
                  value={prodMethod}
                  onChange={(e) => setProdMethod(e.target.value)}
                  placeholder="Handmade, Machine-Made, In-House Artist..."
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1E2A5A] mb-1">
                  Short Description *
                </label>
                <textarea
                  rows={3}
                  required
                  value={prodDesc}
                  onChange={(e) => setProdDesc(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1E2A5A] mb-1">
                  Size &amp; Weight Note
                </label>
                <input
                  type="text"
                  value={prodSize}
                  onChange={(e) => setProdSize(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1E2A5A] mb-1">
                  Customization Availability
                </label>
                <input
                  type="text"
                  value={prodCustom}
                  onChange={(e) => setProdCustom(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1E2A5A] mb-1">
                  Finishes (comma separated)
                </label>
                <input
                  type="text"
                  value={prodFinishes}
                  onChange={(e) => setProdFinishes(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1E2A5A] mb-1">
                  Gallery Photograph
                </label>
                <select
                  value={prodImage}
                  onChange={(e) => setProdImage(e.target.value)}
                  className={inputClass}
                >
                  {IMAGE_PRESETS.map((preset) => (
                    <option key={preset.label} value={preset.url}>
                      {preset.label}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-sm font-medium text-white bg-[#1E2A5A] hover:bg-[#141D40] rounded-sm cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Product</span>
              </button>
            </form>

            {/* Existing Products */}
            <div className="lg:col-span-7 space-y-3">
              {products.map((prod) => (
                <div
                  key={prod.id}
                  className="flex items-center justify-between gap-4 p-4 border border-[#E5E0D5] bg-white"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <img
                      src={prod.image}
                      alt={prod.imageAlt}
                      className="w-16 h-12 object-cover bg-[#F8F6F0] shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs text-[#A67C37]">{prod.categoryLabel}</p>
                      <p className="text-sm font-semibold text-[#141926] truncate">{prod.name}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteProduct(prod.id, prod.name)}
                    aria-label={`Remove ${prod.name}`}
                    className="p-2 text-[#475066] hover:text-[#C8102E] transition-colors shrink-0 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
