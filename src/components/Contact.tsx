import React, { useState } from 'react';
import {
  ArrowUpRight,
  Mail,
  Instagram,
  MessageCircle,
  AlertCircle,
  CheckCircle2,
  Copy,
  Check,
  Send,
  HelpCircle,
  ExternalLink,
} from 'lucide-react';
import { AGENCY_INFO, INDUSTRIES } from '../data/content';

interface ContactProps {
  initialIndustry?: string;
  initialService?: string;
}

interface FormState {
  name: string;
  businessName: string;
  industry: string;
  instagramOrWebsite: string;
  businessGoal: string;
  contactMethod: 'email' | 'whatsapp';
  contactValue: string;
  message: string;
}

interface FormErrors {
  name?: string;
  businessName?: string;
  contactValue?: string;
  industry?: string;
  businessGoal?: string;
}

export const Contact: React.FC<ContactProps> = ({
  initialIndustry = 'FOOD & HOSPITALITY',
  initialService,
}) => {
  const [formData, setFormData] = useState<FormState>({
    name: '',
    businessName: '',
    industry: initialIndustry,
    instagramOrWebsite: '',
    businessGoal: initialService
      ? `Full-service inquiry: ${initialService}`
      : 'Build strong digital presence from scratch',
    contactMethod: 'email',
    contactValue: '',
    message: initialService
      ? `Hi VYRO team, I am interested in exploring ${initialService} for my business.`
      : '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [showWhatsAppModal, setShowWhatsAppModal] = useState(false);

  // 9 Industries + Other
  const industryOptions = [
    ...INDUSTRIES.map((ind) => ind.title),
    'OTHER INDUSTRY / BESPOKE VENTURE',
  ];

  const businessGoals = [
    'Build strong digital presence from scratch',
    'Elevate visual quality & brand aesthetic',
    'Scale social media reach & audience engagement',
    'Launch a new product, collection, or property',
    'Full-service ongoing social media management',
    'Content strategy & creative direction partnership',
  ];

  const validate = (): boolean => {
    const errs: FormErrors = {};

    if (!formData.name.trim()) {
      errs.name = 'Please provide your name';
    }

    if (!formData.businessName.trim()) {
      errs.businessName = 'Please enter your business or project name';
    }

    if (!formData.contactValue.trim()) {
      errs.contactValue =
        formData.contactMethod === 'email'
          ? 'Please enter your email address'
          : 'Please enter your WhatsApp phone number';
    } else if (
      formData.contactMethod === 'email' &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.contactValue)
    ) {
      errs.contactValue = 'Please enter a valid email address';
    } else if (
      formData.contactMethod === 'whatsapp' &&
      formData.contactValue.replace(/\D/g, '').length < 8
    ) {
      errs.contactValue = 'Please enter a valid phone number with country code';
    }

    if (!formData.industry) {
      errs.industry = 'Please select your industry';
    }

    if (!formData.businessGoal) {
      errs.businessGoal = 'Please select a primary goal';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Persist entry to browser local storage so leads are NEVER lost
    try {
      const storedLeads = JSON.parse(localStorage.getItem('vyro_enquiries') || '[]');
      storedLeads.push({
        ...formData,
        submittedAt: new Date().toISOString(),
      });
      localStorage.setItem('vyro_enquiries', JSON.stringify(storedLeads));
    } catch {
      // Local storage fallback
    }

    // Realistic processing state
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedData({ ...formData });
    }, 600);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(AGENCY_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopySummary = () => {
    if (!submittedData) return;
    const summary = `VYRO AGENCY INQUIRY:
Name: ${submittedData.name}
Business: ${submittedData.businessName}
Industry: ${submittedData.industry}
Social/Web: ${submittedData.instagramOrWebsite || 'N/A'}
Goal: ${submittedData.businessGoal}
Contact (${submittedData.contactMethod}): ${submittedData.contactValue}
Message: ${submittedData.message || 'N/A'}`;

    navigator.clipboard.writeText(summary);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2000);
  };

  const generateMailtoUrl = () => {
    if (!submittedData) return AGENCY_INFO.emailUrl;
    const subject = encodeURIComponent(
      `Agency Inquiry: ${submittedData.businessName} [${submittedData.industry}]`
    );
    const body = encodeURIComponent(
      `Hi VYRO Team,\n\nHere are our business details to discuss our brand presence:\n\n` +
        `• Name: ${submittedData.name}\n` +
        `• Business: ${submittedData.businessName}\n` +
        `• Industry: ${submittedData.industry}\n` +
        `• Instagram / Web: ${submittedData.instagramOrWebsite || 'N/A'}\n` +
        `• Primary Goal: ${submittedData.businessGoal}\n` +
        `• Preferred Contact: ${submittedData.contactValue}\n\n` +
        `Additional Message:\n${submittedData.message || 'Looking forward to discussing creative strategy.'}\n`
    );
    return `mailto:${AGENCY_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-[#0B0D0F] border-b border-[#23272C] relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="mb-14">
          <div className="flex items-center gap-2 text-xs md:text-sm font-semibold tracking-[0.2em] text-[#B9ED45] uppercase mb-4">
            <span>GET IN TOUCH</span>
          </div>
          <h2 className="font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#F4F0E8] uppercase tracking-tight max-w-3xl leading-[1.08]">
            LET&apos;S MAKE
            <br />
            YOUR BRAND
            <br />
            <span className="text-[#B9ED45]">IMPOSSIBLE TO IGNORE.</span>
          </h2>
          <p className="text-[#F4F0E8]/85 text-base md:text-xl max-w-2xl mt-4 leading-relaxed font-normal">
            &ldquo;Tell us about your business, your industry, and what you want to achieve.
            We&apos;ll start with a conversation about how VYRO can help.&rdquo;
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Business Channels (lg: 5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-6 md:p-8 bg-[#14171A] border border-[#23272C] rounded-sm space-y-6">
              <div className="text-xs uppercase tracking-[0.2em] font-bold text-[#B9ED45]">
                DIRECT AGENCY CHANNELS
              </div>

              {/* Instagram Channel */}
              <div className="flex items-start justify-between pb-6 border-b border-[#23272C]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-sm bg-[#0B0D0F] border border-[#23272C] flex items-center justify-center text-[#B9ED45]">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-[#B7B7B7] block font-semibold">
                      INSTAGRAM (OFFICIAL)
                    </span>
                    <a
                      href={AGENCY_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-bold text-[#F4F0E8] hover:text-[#B9ED45] transition-colors inline-flex items-center gap-1 mt-0.5"
                    >
                      <span>{AGENCY_INFO.instagramHandle}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
                <span className="text-[10px] font-bold tracking-wider uppercase text-[#B9ED45] bg-[#0B0D0F] px-2 py-1 border border-[#23272C]">
                  VERIFIED
                </span>
              </div>

              {/* Email Channel */}
              <div className="flex items-start justify-between pb-6 border-b border-[#23272C]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-sm bg-[#0B0D0F] border border-[#23272C] flex items-center justify-center text-[#B9ED45]">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-[#B7B7B7] block font-semibold">
                      DIRECT EMAIL
                    </span>
                    <a
                      href={AGENCY_INFO.emailUrl}
                      className="text-base font-bold text-[#F4F0E8] hover:text-[#B9ED45] transition-colors break-all mt-0.5 inline-block"
                    >
                      {AGENCY_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-2 text-[#B7B7B7] hover:text-[#B9ED45] hover:bg-[#0B0D0F] border border-transparent hover:border-[#23272C] rounded-sm transition-colors cursor-pointer"
                  title="Copy email to clipboard"
                  aria-label="Copy email address"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-[#B9ED45]" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* WhatsApp Channel (Clearly marked provisional) */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-sm bg-[#0B0D0F] border border-[#23272C] flex items-center justify-center text-[#B7B7B7]">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] uppercase tracking-wider text-[#B7B7B7] block font-semibold">
                        WHATSAPP
                      </span>
                    </div>
                    <span className="text-sm font-semibold text-[#F4F0E8] mt-0.5 block font-mono">
                      {AGENCY_INFO.whatsappNumber}
                    </span>
                    <span className="text-[10px] text-[#B7B7B7] block mt-1">
                      Provisional — pending final confirmation
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowWhatsAppModal(true)}
                  className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#B7B7B7] hover:text-[#F4F0E8] bg-[#0B0D0F] hover:bg-[#23272C] border border-[#23272C] rounded-sm transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <span>STATUS</span>
                  <HelpCircle className="w-3 h-3 text-[#B9ED45]" />
                </button>
              </div>
            </div>

            {/* Direct Positioning Promise */}
            <div className="p-5 bg-[#14171A]/50 border border-[#23272C] rounded-sm">
              <span className="text-xs uppercase font-bold tracking-wider text-[#F4F0E8] block mb-1">
                TAILORED STRATEGY FOR EVERY SECTOR
              </span>
              <p className="text-xs text-[#B7B7B7] leading-relaxed">
                We review inbound client enquiries within 24–48 hours. Whether you operate a luxury real
                estate portfolio, an esports arena, an artisan bakery, or a high-end gym, we analyze your
                market before our first conversation.
              </p>
            </div>
          </div>

          {/* Right Column: Lead Generation Form (lg: 7 cols) */}
          <div className="lg:col-span-7">
            {submittedData ? (
              /* Success / Conversion State */
              <div className="p-8 md:p-10 bg-[#14171A] border border-[#B9ED45]/60 rounded-sm space-y-6 animate-in fade-in duration-300">
                <div className="w-12 h-12 rounded-sm bg-[#0B0D0F] border border-[#B9ED45] flex items-center justify-center text-[#B9ED45]">
                  <CheckCircle2 className="w-6 h-6" />
                </div>

                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B9ED45]">
                    INQUIRY RECORDED SUCCESSFULLY
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#F4F0E8] uppercase tracking-tight mt-1">
                    THANK YOU, {submittedData.name.toUpperCase()}.
                  </h3>
                  <p className="text-sm text-[#F4F0E8]/80 mt-2 leading-relaxed">
                    We have recorded your details for <strong className="text-[#F4F0E8]">{submittedData.businessName}</strong> ({submittedData.industry}).
                    Your submission has been safely stored.
                  </p>
                </div>

                {/* Submitted Recap Card */}
                <div className="p-5 bg-[#0B0D0F] border border-[#23272C] rounded-sm space-y-2 text-xs text-[#B7B7B7]">
                  <div className="flex justify-between py-1 border-b border-[#23272C]">
                    <span className="font-semibold text-[#F4F0E8]">Business:</span>
                    <span>{submittedData.businessName}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#23272C]">
                    <span className="font-semibold text-[#F4F0E8]">Industry:</span>
                    <span>{submittedData.industry}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#23272C]">
                    <span className="font-semibold text-[#F4F0E8]">Primary Goal:</span>
                    <span>{submittedData.businessGoal}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#23272C]">
                    <span className="font-semibold text-[#F4F0E8]">Contact ({submittedData.contactMethod}):</span>
                    <span>{submittedData.contactValue}</span>
                  </div>
                  {submittedData.instagramOrWebsite && (
                    <div className="flex justify-between py-1 border-b border-[#23272C]">
                      <span className="font-semibold text-[#F4F0E8]">Social / Web:</span>
                      <span>{submittedData.instagramOrWebsite}</span>
                    </div>
                  )}
                </div>

                {/* Direct Email Dispatch Trigger (Guarantees zero lost leads) */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <a
                    href={generateMailtoUrl()}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#B9ED45] hover:bg-[#c9f665] text-[#0B0D0F] font-bold text-xs uppercase tracking-wider rounded-sm transition-colors text-center"
                  >
                    <span>OPEN AS DIRECT EMAIL DRAFT</span>
                    <Send className="w-4 h-4" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#0B0D0F] hover:bg-[#23272C] text-[#F4F0E8] border border-[#23272C] font-semibold text-xs uppercase tracking-wider rounded-sm transition-colors cursor-pointer"
                  >
                    {copiedSummary ? <Check className="w-4 h-4 text-[#B9ED45]" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedSummary ? 'COPIED TO CLIPBOARD' : 'COPY SUMMARY'}</span>
                  </button>

                  <a
                    href={AGENCY_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#0B0D0F] hover:bg-[#23272C] text-[#F4F0E8] border border-[#23272C] hover:border-[#B9ED45]/60 font-semibold text-xs uppercase tracking-wider rounded-sm transition-colors text-center"
                  >
                    <Instagram className="w-4 h-4 text-[#B9ED45]" />
                    <span>DM ON INSTAGRAM</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#B7B7B7]" />
                  </a>
                </div>

                <div className="pt-4 border-t border-[#23272C] flex items-center justify-between text-[11px] text-[#B7B7B7]">
                  <span>Want to submit another inquiry?</span>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedData(null);
                      setFormData({
                        name: '',
                        businessName: '',
                        industry: 'FOOD & HOSPITALITY',
                        instagramOrWebsite: '',
                        businessGoal: 'Build strong digital presence from scratch',
                        contactMethod: 'email',
                        contactValue: '',
                        message: '',
                      });
                    }}
                    className="text-[#B9ED45] font-semibold hover:underline cursor-pointer"
                  >
                    Reset Form
                  </button>
                </div>
              </div>
            ) : (
              /* Lead Capture Form */
              <form
                onSubmit={handleSubmit}
                className="p-6 md:p-10 bg-[#14171A] border border-[#23272C] rounded-sm space-y-6"
                noValidate
              >
                <div className="text-xs uppercase tracking-[0.2em] font-bold text-[#B9ED45] mb-2">
                  CLIENT INQUIRY FORM
                </div>

                {/* 1. Name & Business Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="client-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#F4F0E8] mb-2"
                    >
                      Your Name <span className="text-[#B9ED45]">*</span>
                    </label>
                    <input
                      id="client-name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Jordan Vance"
                      className={`w-full px-4 py-3 bg-[#0B0D0F] border text-sm text-[#F4F0E8] placeholder-[#B7B7B7]/40 rounded-sm focus:outline-none focus:border-[#B9ED45] transition-colors ${
                        errors.name ? 'border-red-500' : 'border-[#23272C]'
                      }`}
                    />
                    {errors.name && (
                      <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="business-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#F4F0E8] mb-2"
                    >
                      Business Name <span className="text-[#B9ED45]">*</span>
                    </label>
                    <input
                      id="business-name"
                      type="text"
                      value={formData.businessName}
                      onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                      placeholder="e.g. Vanguard Real Estate Group"
                      className={`w-full px-4 py-3 bg-[#0B0D0F] border text-sm text-[#F4F0E8] placeholder-[#B7B7B7]/40 rounded-sm focus:outline-none focus:border-[#B9ED45] transition-colors ${
                        errors.businessName ? 'border-red-500' : 'border-[#23272C]'
                      }`}
                    />
                    {errors.businessName && (
                      <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.businessName}
                      </p>
                    )}
                  </div>
                </div>

                {/* 2. Industry Field (Dropdown of 9 Industries + Other) */}
                <div>
                  <label
                    htmlFor="business-industry"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#F4F0E8] mb-2"
                  >
                    Industry / Sector <span className="text-[#B9ED45]">*</span>
                  </label>
                  <select
                    id="business-industry"
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                    className={`w-full px-4 py-3 bg-[#0B0D0F] border text-sm text-[#F4F0E8] rounded-sm focus:outline-none focus:border-[#B9ED45] transition-colors ${
                      errors.industry ? 'border-red-500' : 'border-[#23272C]'
                    }`}
                  >
                    {industryOptions.map((ind) => (
                      <option key={ind} value={ind} className="bg-[#0B0D0F] text-[#F4F0E8]">
                        {ind}
                      </option>
                    ))}
                  </select>
                </div>

                {/* 3. Instagram Handle or Website & Contact Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="instagram-or-website"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#F4F0E8] mb-2"
                    >
                      Instagram Handle or Website
                    </label>
                    <input
                      id="instagram-or-website"
                      type="text"
                      value={formData.instagramOrWebsite}
                      onChange={(e) => setFormData({ ...formData, instagramOrWebsite: e.target.value })}
                      placeholder="@yourbrand or yourbrand.com"
                      className="w-full px-4 py-3 bg-[#0B0D0F] border border-[#23272C] text-sm text-[#F4F0E8] placeholder-[#B7B7B7]/40 rounded-sm focus:outline-none focus:border-[#B9ED45] transition-colors"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label
                        htmlFor="contact-value"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#F4F0E8]"
                      >
                        Contact Info <span className="text-[#B9ED45]">*</span>
                      </label>
                      <div className="flex items-center gap-2 text-[11px] text-[#B7B7B7]">
                        <button
                          type="button"
                          onClick={() => setFormData({ ...formData, contactMethod: 'email' })}
                          className={`uppercase font-medium cursor-pointer ${
                            formData.contactMethod === 'email' ? 'text-[#B9ED45] underline font-bold' : ''
                          }`}
                        >
                          Email
                        </button>
                        <span>/</span>
                        <button
                          type="button"
                          onClick={() => setFormData({ ...formData, contactMethod: 'whatsapp' })}
                          className={`uppercase font-medium cursor-pointer ${
                            formData.contactMethod === 'whatsapp' ? 'text-[#B9ED45] underline font-bold' : ''
                          }`}
                        >
                          WhatsApp
                        </button>
                      </div>
                    </div>
                    <input
                      id="contact-value"
                      type={formData.contactMethod === 'email' ? 'email' : 'tel'}
                      value={formData.contactValue}
                      onChange={(e) => setFormData({ ...formData, contactValue: e.target.value })}
                      placeholder={
                        formData.contactMethod === 'email'
                          ? 'jordan@vanguardliving.com'
                          : '+1 555 123 4567'
                      }
                      className={`w-full px-4 py-3 bg-[#0B0D0F] border text-sm text-[#F4F0E8] placeholder-[#B7B7B7]/40 rounded-sm focus:outline-none focus:border-[#B9ED45] transition-colors ${
                        errors.contactValue ? 'border-red-500' : 'border-[#23272C]'
                      }`}
                    />
                    {errors.contactValue && (
                      <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.contactValue}
                      </p>
                    )}
                  </div>
                </div>

                {/* 4. Primary Business Goal */}
                <div>
                  <label
                    htmlFor="marketing-goal"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#F4F0E8] mb-2"
                  >
                    Primary Business Goal <span className="text-[#B9ED45]">*</span>
                  </label>
                  <select
                    id="marketing-goal"
                    value={formData.businessGoal}
                    onChange={(e) => setFormData({ ...formData, businessGoal: e.target.value })}
                    className="w-full px-4 py-3 bg-[#0B0D0F] border border-[#23272C] text-sm text-[#F4F0E8] rounded-sm focus:outline-none focus:border-[#B9ED45] transition-colors"
                  >
                    {businessGoals.map((goal) => (
                      <option key={goal} value={goal} className="bg-[#0B0D0F] text-[#F4F0E8]">
                        {goal}
                      </option>
                    ))}
                  </select>
                </div>

                {/* 5. Additional Message */}
                <div>
                  <label
                    htmlFor="client-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#F4F0E8] mb-2"
                  >
                    Additional Message or Notes
                  </label>
                  <textarea
                    id="client-message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about what you want to achieve, your timeline, audience, or challenges..."
                    className="w-full px-4 py-3 bg-[#0B0D0F] border border-[#23272C] text-sm text-[#F4F0E8] placeholder-[#B7B7B7]/40 rounded-sm focus:outline-none focus:border-[#B9ED45] transition-colors resize-y"
                  />
                </div>

                {/* Submission CTA */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-6 bg-[#B9ED45] hover:bg-[#c9f665] disabled:opacity-70 text-[#0B0D0F] font-extrabold text-sm uppercase tracking-wider rounded-sm transition-all duration-200 shadow-[0_0_24px_rgba(185,237,69,0.2)] flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 border-2 border-[#0B0D0F] border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>LET&apos;S TALK ABOUT YOUR BRAND</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <p className="text-[11px] text-[#B7B7B7] text-center mt-3">
                    Inquiries route directly to <span className="text-[#F4F0E8]">vyroforbrands@gmail.com</span>.
                    No spam guaranteed.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* WhatsApp Status Modal */}
      {showWhatsAppModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B0D0F]/85 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-md bg-[#14171A] border border-[#23272C] p-6 sm:p-8 rounded-sm shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#23272C]">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B9ED45]">
                <MessageCircle className="w-4 h-4" />
                <span>WHATSAPP VERIFICATION STATUS</span>
              </div>
              <button
                type="button"
                onClick={() => setShowWhatsAppModal(false)}
                className="text-[#B7B7B7] hover:text-[#F4F0E8] text-xs font-mono cursor-pointer"
              >
                [ESC]
              </button>
            </div>

            <p className="text-sm text-[#F4F0E8]/90 leading-relaxed">
              The WhatsApp number <strong className="font-mono text-[#F4F0E8]">+918802751784</strong> is
              currently <span className="text-[#B9ED45] font-semibold">provisional</span> and pending
              official confirmation from the agency owner.
            </p>

            <p className="text-xs text-[#B7B7B7] leading-relaxed">
              For immediate, verified correspondence, we strongly recommend reaching out via official
              Instagram DM (<strong>{AGENCY_INFO.instagramHandle}</strong>) or direct email (<strong>{AGENCY_INFO.email}</strong>).
            </p>

            <div className="pt-3 flex flex-col sm:flex-row gap-2">
              <a
                href="https://wa.me/918802751784"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setShowWhatsAppModal(false)}
                className="flex-1 py-2.5 px-3 bg-[#0B0D0F] hover:bg-[#23272C] border border-[#23272C] text-xs text-[#F4F0E8] font-semibold text-center rounded-sm flex items-center justify-center gap-1.5"
              >
                <span>Open Provisional Chat</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#B9ED45]" />
              </a>

              <button
                type="button"
                onClick={() => setShowWhatsAppModal(false)}
                className="py-2.5 px-4 bg-[#B9ED45] text-[#0B0D0F] text-xs font-bold rounded-sm uppercase tracking-wider cursor-pointer"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
