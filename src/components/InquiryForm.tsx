import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Upload, X, ArrowUpRight, AlertCircle } from 'lucide-react';
import { BRAND, CATEGORY_OPTIONS } from '../content/siteContent';
import type { InquirySubmissionResponse } from '../types';

export interface InquiryPrefill {
  product?: string;
  artwork?: boolean;
  engraving?: boolean;
  method?: string;
}

interface InquiryFormProps {
  prefill?: InquiryPrefill;
  compact?: boolean;
}

export function InquiryForm({ prefill, compact = false }: InquiryFormProps) {
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [country, setCountry] = useState('');
  const [email, setEmail] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [productInterest, setProductInterest] = useState(
    prefill?.product || CATEGORY_OPTIONS[0].label
  );
  const [manufacturingPreference, setManufacturingPreference] = useState(
    prefill?.method || 'Open to Both (Handmade & Machine-Made)'
  );
  const [orderQuantity, setOrderQuantity] = useState('');
  const [customArtworkRequired, setCustomArtworkRequired] = useState<'Yes' | 'No'>(
    prefill?.artwork ? 'Yes' : 'No'
  );
  const [logoOrEngravingRequired, setLogoOrEngravingRequired] = useState<'Yes' | 'No'>(
    prefill?.engraving ? 'Yes' : 'No'
  );
  const [message, setMessage] = useState('');

  const [artworkFile, setArtworkFile] = useState<{
    fileName: string;
    dataBase64: string;
    previewUrl: string;
  } | null>(null);
  const [fileError, setFileError] = useState('');
  const [formError, setFormError] = useState('');
  const [staticFallbackUrl, setStaticFallbackUrl] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<InquirySubmissionResponse | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (prefill?.product) setProductInterest(prefill.product);
    if (prefill?.artwork !== undefined) setCustomArtworkRequired(prefill.artwork ? 'Yes' : 'No');
    if (prefill?.engraving !== undefined) setLogoOrEngravingRequired(prefill.engraving ? 'Yes' : 'No');
    if (prefill?.method) setManufacturingPreference(prefill.method);
  }, [prefill]);

  const buildWhatsAppSummary = (referenceId?: string) => {
    const lines = [
      'Hello Authentic Singing Bowl Nepal,',
      referenceId
        ? `I submitted a wholesale inquiry (${referenceId}).`
        : 'I would like to send a wholesale manufacturing inquiry:',
      `Name: ${fullName.trim()}`,
      `Company: ${companyName.trim()} (${country.trim()})`,
      `Email: ${email.trim()}`,
      `WhatsApp: ${whatsappNumber.trim()}`,
      `Product: ${productInterest.trim()}`,
      `Method: ${manufacturingPreference}`,
      `Quantity: ${orderQuantity.trim()}`,
      `Custom Artwork: ${customArtworkRequired} | Engraving/Logo: ${logoOrEngravingRequired}`,
      `Message: ${message.trim()}`,
      artworkFile ? `(I also have a reference image ready to attach: ${artworkFile.fileName})` : '',
    ].filter(Boolean);
    return `https://wa.me/${BRAND.whatsappDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError('');
    const file = e.target.files?.[0];
    if (!file) return;

    const allowed = ['image/png', 'image/jpeg', 'image/webp'];
    if (!allowed.includes(file.type)) {
      setFileError('Please select a PNG, JPG, or WEBP image file.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setFileError('Reference image must be 5 MB or smaller.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (result) {
        setArtworkFile({
          fileName: file.name,
          dataBase64: result,
          previewUrl: result,
        });
      }
    };
    reader.onerror = () => setFileError('Could not read the selected file.');
    reader.readAsDataURL(file);
  };

  const clearFile = () => {
    setArtworkFile(null);
    setFileError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setStaticFallbackUrl(null);

    if (
      !fullName.trim() ||
      !companyName.trim() ||
      !country.trim() ||
      !email.trim() ||
      !whatsappNumber.trim() ||
      !productInterest.trim() ||
      !orderQuantity.trim() ||
      !message.trim()
    ) {
      setFormError('Please fill in all required fields marked with an asterisk.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please provide a valid email address.');
      return;
    }

    const payload = {
      fullName: fullName.trim(),
      companyName: companyName.trim(),
      country: country.trim(),
      email: email.trim(),
      whatsappNumber: whatsappNumber.trim(),
      productInterest: productInterest.trim(),
      manufacturingPreference,
      orderQuantity: orderQuantity.trim(),
      customArtworkRequired,
      logoOrEngravingRequired,
      message: message.trim(),
      artworkUpload: artworkFile
        ? {
            fileName: artworkFile.fileName,
            dataBase64: artworkFile.dataBase64,
          }
        : undefined,
    };

    const externalEndpoint = (
      import.meta.env.VITE_INQUIRY_ENDPOINT as string | undefined
    )?.trim();

    setSubmitting(true);
    try {
      // 1. Try built-in server API (available when running Express server.ts)
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      const contentType = response.headers.get('content-type') || '';

      if (contentType.includes('application/json')) {
        const data = await response.json();
        if (!response.ok) {
          setFormError(data.error || 'Could not submit inquiry. Please try again.');
          return;
        }
        setConfirmation(data as InquirySubmissionResponse);
        return;
      }

      // 2. If deployed statically on Vercel without Express API, check configured external endpoint
      if (externalEndpoint && /^https:\/\//i.test(externalEndpoint)) {
        const extRes = await fetch(externalEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            ...payload,
            artworkUpload: undefined,
            artworkNote: artworkFile ? `Attached filename: ${artworkFile.fileName}` : 'None',
          }),
        });
        if (!extRes.ok) {
          setFormError(
            'We could not deliver your inquiry through the form service right now. Please send it directly via WhatsApp below.'
          );
          setStaticFallbackUrl(buildWhatsAppSummary());
          return;
        }
        setConfirmation({
          success: true,
          referenceId: 'SUBMITTED',
          receivedAt: new Date().toISOString(),
          hasArtwork: Boolean(artworkFile),
          artworkFileName: artworkFile?.fileName || null,
          whatsappUrl: buildWhatsAppSummary(),
        });
        return;
      }

      // 3. Honest fallback when static hosting has no form backend configured — never fake success!
      setFormError(
        'Direct web-form storage is not connected on this static hosting deployment yet. Your inquiry details are ready — click the button below to send everything straight to our WhatsApp desk.'
      );
      setStaticFallbackUrl(buildWhatsAppSummary());
    } catch {
      setFormError(
        'Unable to reach the inquiry server right now. You can send your completed details directly via WhatsApp below.'
      );
      setStaticFallbackUrl(buildWhatsAppSummary());
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setConfirmation(null);
    setFullName('');
    setCompanyName('');
    setCountry('');
    setEmail('');
    setWhatsappNumber('');
    setOrderQuantity('');
    setMessage('');
    clearFile();
    setFormError('');
    setStaticFallbackUrl(null);
  };

  if (confirmation) {
    return (
      <div className="bg-[#F8F6F0] border border-[#E5E0D5] p-6 sm:p-8 md:p-10">
        <div className="flex items-start gap-4 mb-6">
          <CheckCircle2 className="w-7 h-7 text-[#1E2A5A] shrink-0 mt-0.5" strokeWidth={1.75} />
          <div>
            <h3 className="font-serif-display text-3xl font-semibold text-[#1E2A5A] mb-2">
              Wholesale Inquiry Received
            </h3>
            <p className="text-sm leading-relaxed text-[#475066]">
              Thank you for contacting Authentic Singing Bowl Nepal. Your inquiry has been recorded
              with our export and manufacturing desk.
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-6 border-y border-[#E5E0D5] text-sm mb-8">
          <div>
            <dt className="text-xs text-[#475066] mb-1">Inquiry Reference</dt>
            <dd className="font-semibold text-[#141926] tabular-nums">{confirmation.referenceId}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#475066] mb-1">Submitted</dt>
            <dd className="text-[#141926] tabular-nums">
              {new Date(confirmation.receivedAt).toLocaleString()}
            </dd>
          </div>
          {confirmation.hasArtwork && (
            <div className="sm:col-span-2">
              <dt className="text-xs text-[#475066] mb-1">Attached Reference Artwork</dt>
              <dd className="text-[#141926]">{confirmation.artworkFileName}</dd>
            </div>
          )}
        </dl>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={confirmation.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-medium text-white bg-[#1E2A5A] hover:bg-[#141D40] transition-colors rounded-sm whitespace-nowrap"
          >
            <span>Continue on WhatsApp</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={resetForm}
            className="inline-flex items-center justify-center px-6 py-3 min-h-[44px] text-sm font-medium text-[#1E2A5A] bg-white border border-[#E5E0D5] hover:border-[#1E2A5A] transition-colors rounded-sm whitespace-nowrap cursor-pointer"
          >
            Submit Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  // text-base (16px) on mobile prevents automatic iPhone Safari zoom on input focus.
  const inputClass =
    'w-full px-3.5 py-2.5 min-h-[44px] text-base md:text-sm bg-white border border-[#D8D1C2] text-[#141926] placeholder:text-[#7A8294] focus:border-[#1E2A5A] transition-colors rounded-sm';
  const labelClass = 'block text-xs font-semibold text-[#1E2A5A] mb-1.5';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={compact ? 'space-y-5' : 'bg-[#F8F6F0] border border-[#E5E0D5] p-5 sm:p-8 md:p-10 space-y-6'}
    >
      {formError && (
        <div
          role="alert"
          className="p-4 bg-white border border-[#C8102E]/40 text-sm text-[#8F0C22] space-y-3"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{formError}</span>
          </div>
          {staticFallbackUrl && (
            <a
              href={staticFallbackUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] text-xs font-medium text-white bg-[#1E2A5A] hover:bg-[#141D40] rounded-sm transition-colors"
            >
              <span>Send Filled Inquiry on WhatsApp</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label htmlFor="inq-fullName" className={labelClass}>
            Full Name *
          </label>
          <input
            id="inq-fullName"
            type="text"
            required
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="inq-companyName" className={labelClass}>
            Company Name *
          </label>
          <input
            id="inq-companyName"
            type="text"
            required
            autoComplete="organization"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Company, studio, or brand name"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="inq-country" className={labelClass}>
            Country *
          </label>
          <input
            id="inq-country"
            type="text"
            required
            autoComplete="country-name"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            placeholder="Destination country"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="inq-email" className={labelClass}>
            Email *
          </label>
          <input
            id="inq-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="inq-whatsapp" className={labelClass}>
            WhatsApp Number *
          </label>
          <input
            id="inq-whatsapp"
            type="tel"
            required
            autoComplete="tel"
            value={whatsappNumber}
            onChange={(e) => setWhatsappNumber(e.target.value)}
            placeholder="+1 555 000 0000"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="inq-quantity" className={labelClass}>
            Order Quantity *
          </label>
          <input
            id="inq-quantity"
            type="text"
            required
            value={orderQuantity}
            onChange={(e) => setOrderQuantity(e.target.value)}
            placeholder="e.g., 50 bowls, 20 chakra sets, or prior-arranged custom project"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="inq-product" className={labelClass}>
            Product Interest *
          </label>
          <input
            id="inq-product"
            list="product-interest-options"
            required
            value={productInterest}
            onChange={(e) => setProductInterest(e.target.value)}
            className={inputClass}
          />
          <datalist id="product-interest-options">
            {CATEGORY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.label} />
            ))}
          </datalist>
        </div>

        <div>
          <label htmlFor="inq-method" className={labelClass}>
            Manufacturing Preference *
          </label>
          <select
            id="inq-method"
            value={manufacturingPreference}
            onChange={(e) => setManufacturingPreference(e.target.value)}
            className={inputClass}
          >
            <option value="Open to Both (Handmade & Machine-Made)">
              Open to Both (Handmade &amp; Machine-Made)
            </option>
            <option value="Handmade">Handmade Singing Bowls</option>
            <option value="Machine-Made">Machine-Made Singing Bowls</option>
            <option value="Mixed Wholesale Order">Mixed Wholesale Order</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
        <fieldset>
          <legend className={labelClass}>Custom Artwork Required?</legend>
          <div className="flex gap-3">
            {(['Yes', 'No'] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setCustomArtworkRequired(option)}
                className={`flex-1 py-2.5 px-4 min-h-[44px] text-sm font-medium border rounded-sm transition-colors cursor-pointer ${
                  customArtworkRequired === option
                    ? 'bg-[#1E2A5A] text-white border-[#1E2A5A]'
                    : 'bg-white text-[#475066] border-[#D8D1C2] hover:border-[#1E2A5A]'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className={labelClass}>Logo or Engraving Required?</legend>
          <div className="flex gap-3">
            {(['Yes', 'No'] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setLogoOrEngravingRequired(option)}
                className={`flex-1 py-2.5 px-4 min-h-[44px] text-sm font-medium border rounded-sm transition-colors cursor-pointer ${
                  logoOrEngravingRequired === option
                    ? 'bg-[#1E2A5A] text-white border-[#1E2A5A]'
                    : 'bg-white text-[#475066] border-[#D8D1C2] hover:border-[#1E2A5A]'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      {/* Reference Artwork Upload */}
      <div>
        <span className={labelClass}>Reference Artwork or Logo Upload (Optional)</span>
        <p className="text-xs text-[#475066] mb-2.5">
          Share a sketch, logo, pattern, or reference photograph (PNG, JPG, or WEBP up to 5 MB).
        </p>

        {!artworkFile ? (
          <label className="flex items-center justify-center gap-2.5 px-4 py-5 min-h-[56px] bg-white border border-dashed border-[#C5BDAE] hover:border-[#1E2A5A] transition-colors rounded-sm cursor-pointer text-sm text-[#475066]">
            <Upload className="w-4 h-4 text-[#A67C37]" />
            <span>Attach Reference Image</span>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleFileChange}
              className="sr-only"
            />
          </label>
        ) : (
          <div className="flex items-center justify-between gap-4 p-3 bg-white border border-[#D8D1C2] rounded-sm">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={artworkFile.previewUrl}
                alt="Uploaded reference artwork preview"
                className="w-12 h-12 object-cover border border-[#E5E0D5] shrink-0"
              />
              <span className="text-xs font-medium text-[#141926] truncate">
                {artworkFile.fileName}
              </span>
            </div>
            <button
              type="button"
              onClick={clearFile}
              aria-label="Remove reference artwork"
              className="p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center text-[#475066] hover:text-[#C8102E] transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}
        {fileError && <p className="text-xs text-[#C8102E] mt-1.5">{fileError}</p>}
      </div>

      <div>
        <label htmlFor="inq-message" className={labelClass}>
          Project Details &amp; Message *
        </label>
        <textarea
          id="inq-message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your preferred sizes, finishes, custom artwork vision, engraving placement, or wholesale destination..."
          className={inputClass}
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center px-8 py-3.5 min-h-[48px] text-sm font-medium text-white bg-[#1E2A5A] hover:bg-[#141D40] disabled:opacity-60 transition-colors rounded-sm whitespace-nowrap cursor-pointer"
        >
          {submitting ? 'Submitting Inquiry…' : 'Submit Wholesale Inquiry'}
        </button>
        <p className="text-xs text-[#475066]">
          Direct manufacturer desk · Nepal · Wholesale inquiries &amp; prior-arranged custom orders
        </p>
      </div>
    </form>
  );
}
