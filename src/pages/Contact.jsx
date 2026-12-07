import 'react-phone-number-input/style.css';
import '../../app.css';
import { useRef, useState } from 'react';
import PhoneInput, {
  getCountries,
  getCountryCallingCode,
  isPossiblePhoneNumber,
} from 'react-phone-number-input';
import englishPhoneLabels from 'react-phone-number-input/locale/en';
import arabicPhoneLabels from 'react-phone-number-input/locale/ar';
import {
  ArrowRight,
  Clock,
  FileText,
  Headphones,
  Mail,
  MapPin,
  Phone,
  Printer,
} from 'lucide-react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import TurnstileWidget from '../components/TurnstileWidget.jsx';
import { useLanguage } from '../i18n/LanguageContext.jsx';

import contactHeroImage from '../../imgs/contact/hero-img.png';

const contactEmail = 'info@salahuddinss.com.bh';
const MESSAGE_MIN_LENGTH = 20;
const MESSAGE_MAX_LENGTH = 4_000;
const withCallingCodes = (labels) => ({
  ...labels,
  ...Object.fromEntries(
    getCountries().map((country) => [
      country,
      `${labels[country]} (+${getCountryCallingCode(country)})`,
    ]),
  ),
});

const englishPhoneLabelsWithCodes = withCallingCodes(englishPhoneLabels);
const arabicPhoneLabelsWithCodes = withCallingCodes(arabicPhoneLabels);

function CountryCallingCode({ country }) {
  return (
    <span className="contact-country-code" aria-hidden="true">
      {country ? `+${getCountryCallingCode(country)}` : '+'}
    </span>
  );
}

const inquiryCategories = [
  'General Inquiry',
  'AEC Software & Licensing',
  'IT & Hardware Supply',
  '3D Laser Scanning',
  'Ground Penetrating Radar',
  'Cybersecurity & Surveillance',
  'Digital Solutions & AI',
  'Careers',
];
const quotePartnerCategories = [
  'Adobe',
  'Autodesk',
  'Bentley Systems',
  'Lumion',
  'Oracle Primavera',
  'SketchUp',
];
const quoteSolutionCategories = [
  'AEC Software & Licensing',
  'IT & Hardware Supply',
  'Cybersecurity & Surveillance',
  '3D Laser Scanning',
];
const quoteCategories = [...quotePartnerCategories, ...quoteSolutionCategories];
const contactCategories = [...inquiryCategories, ...quoteCategories];
const getInitialCategory = () => {
  if (typeof window === 'undefined') return '';
  const categoryParam = new URLSearchParams(window.location.search).get('category');
  const requestedCategory =
    categoryParam === 'App & AI Solutions' ? 'Digital Solutions & AI' : categoryParam;
  return contactCategories.includes(requestedCategory) ? requestedCategory : '';
};
const getInitialPurpose = () => {
  if (typeof window === 'undefined') return 'inquiry';
  const purposeParam = new URLSearchParams(window.location.search).get('purpose');
  if (purposeParam === 'inquiry' || purposeParam === 'quote') return purposeParam;
  const category = getInitialCategory();
  return quoteCategories.includes(category) ? 'quote' : 'inquiry';
};
const mapQuery = encodeURIComponent('Salahuddin Softtech Solutions, Manama, Bahrain');
const mapsEmbedApiKey = import.meta.env.VITE_GOOGLE_MAPS_EMBED_API_KEY;
const mapsEmbedSrc = mapsEmbedApiKey
  ? `https://www.google.com/maps/embed/v1/place?key=${mapsEmbedApiKey}&q=${mapQuery}`
  : `https://www.google.com/maps?q=${mapQuery}&output=embed`;

const fieldNames = {
  fullName: 'Full name',
  email: 'Email address',
  phone: 'Phone number',
  interest: 'Interest',
  message: 'Message',
};

function validateContactForm(form) {
  const formData = new FormData(form);
  const errors = {};
  const fullName = String(formData.get(fieldNames.fullName) || '').trim();
  const email = String(formData.get(fieldNames.email) || '').trim();
  const phone = String(formData.get(fieldNames.phone) || '').trim();
  const interest = String(formData.get(fieldNames.interest) || '').trim();
  const message = String(formData.get(fieldNames.message) || '').trim();

  if (!fullName) errors.fullName = 'Please enter your full name.';
  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/u.test(email)) {
    errors.email = 'Please enter a valid email address, such as name@company.com.';
  }

  if (phone) {
    const digitCount = (phone.match(/\d/g) || []).length;
    if (
      !/^[+\d][\d\s().-]*$/u.test(phone)
      || digitCount < 7
      || digitCount > 15
      || !isPossiblePhoneNumber(phone)
    ) {
      errors.phone = 'Please enter a valid phone number including the country code.';
    }
  }

  if (!interest) errors.interest = 'Please select how we can help.';
  if (!message) {
    errors.message = 'Please enter your message.';
  } else if (message.length < MESSAGE_MIN_LENGTH) {
    errors.message = `Please enter at least ${MESSAGE_MIN_LENGTH} characters.`;
  }
  return errors;
}

export default function ContactPage() {
  const { isArabic } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState(getInitialCategory);
  const [contactPurpose, setContactPurpose] = useState(getInitialPurpose);
  const [submissionStatus, setSubmissionStatus] = useState('idle');
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileStatus, setTurnstileStatus] = useState('loading');
  const [turnstileResetSignal, setTurnstileResetSignal] = useState(0);
  const [fieldErrors, setFieldErrors] = useState({});
  const [messageLength, setMessageLength] = useState(0);
  const [phoneValue, setPhoneValue] = useState();
  const formStartedAtRef = useRef(Date.now());

  const handleInterestChange = (event) => {
    const nextCategory = event.currentTarget.value;
    setSelectedCategory(nextCategory);
    setFieldErrors((errors) => {
      if (!errors.interest) return errors;
      const nextErrors = { ...errors };
      delete nextErrors.interest;
      return nextErrors;
    });
  };

  const handlePurposeChange = (event) => {
    setContactPurpose(event.target.value);
    setSelectedCategory('');
    setFieldErrors((errors) => {
      if (!errors.interest) return errors;
      const nextErrors = { ...errors };
      delete nextErrors.interest;
      return nextErrors;
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    const validationErrors = validateContactForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      setSubmissionStatus('validation');
      const firstInvalidField = form.querySelector(`[data-field="${Object.keys(validationErrors)[0]}"]`);
      firstInvalidField?.focus();
      return;
    }

    const formData = new FormData(form);
    const effectiveTurnstileToken =
      turnstileToken || String(formData.get('cf-turnstile-response') || '');

    if (!effectiveTurnstileToken) {
      setSubmissionStatus('security');
      return;
    }

    const payload = {
      fullName: formData.get('Full name'),
      email: formData.get('Email address'),
      phone: formData.get('Phone number'),
      company: formData.get('Company name'),
      purpose: contactPurpose,
      interest: formData.get('Interest'),
      message: formData.get('Message'),
      website: formData.get('website'),
      startedAt: formStartedAtRef.current,
      submissionId: window.crypto.randomUUID(),
      turnstileToken: effectiveTurnstileToken,
    };

    setSubmissionStatus('sending');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        credentials: 'same-origin',
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.ok !== true) {
        if (result?.code === 'security_check_failed') {
          setSubmissionStatus('security');
          setTurnstileResetSignal((value) => value + 1);
          return;
        }
        throw new Error('Unable to submit the contact form.');
      }

      form.reset();
      setFieldErrors({});
      setMessageLength(0);
      setPhoneValue(undefined);
      setSelectedCategory('');
      setTurnstileResetSignal((value) => value + 1);
      formStartedAtRef.current = Date.now();
      setSubmissionStatus('success');
    } catch {
      setTurnstileResetSignal((value) => value + 1);
      setSubmissionStatus('error');
    }
  };

  return (
    <div className="contact-page">
      <Navbar isVisible />

      <main>
        <section className="contact-hero">
          <div className="site-breadcrumb">
            <a href="/">Home</a> / <span>Contact Us</span>
          </div>

          <div className="contact-hero-grid">
            <div className="contact-hero-copy">
              <h1 className="site-page-title">
                Get In Touch
              </h1>
              <p className="site-page-tagline">
                Let's help each other grow
              </p>
              <p className="site-page-intro">
                Have a question, need expert advice, or ready to start your next project? We&apos;re here to help. Get in touch with our team and we&apos;ll get back to you as soon as possible.
              </p>
            </div>

            <div className="contact-hero-art" aria-hidden="true">
              <img
                src={contactHeroImage}
                alt=""
                width="1000"
                height="370"
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
            </div>
          </div>
        </section>

        <section className="contact-main-grid">
          <div className="contact-form-panel">
            <h2 className="site-heading-small">Send Us a Message</h2>
            <span className="about-title-rule" aria-hidden="true" />
            <p>Fill out the form below and we&apos;ll get back to you.</p>

            <form
              className="contact-form"
              action="/api/contact"
              method="post"
              onSubmit={handleSubmit}
              noValidate
              aria-busy={submissionStatus === 'sending'}
              onInput={(event) => {
                const field = event.target.dataset.field;
                if (field) {
                  if (field === 'message') setMessageLength(event.target.value.length);
                  setFieldErrors((errors) => {
                    if (!errors[field]) return errors;
                    const nextErrors = { ...errors };
                    delete nextErrors[field];
                    return nextErrors;
                  });
                }
                if (submissionStatus !== 'sending') {
                  setSubmissionStatus('idle');
                }
              }}
            >
              <input
                className="contact-honeypot"
                name="website"
                type="text"
                tabIndex="-1"
                autoComplete="off"
                aria-hidden="true"
              />
              <label className="contact-field-name">
                <span>Full Name <em className="contact-required-marker" aria-hidden="true">*</em></span>
                <input id="contact-full-name" data-field="fullName" name="Full name" type="text" placeholder=" " autoComplete="name" maxLength="100" required aria-required="true" aria-invalid={Boolean(fieldErrors.fullName)} aria-describedby={fieldErrors.fullName ? 'contact-full-name-error' : undefined} />
                {fieldErrors.fullName && <p id="contact-full-name-error" className="contact-field-error">{fieldErrors.fullName}</p>}
              </label>
              <label className="contact-field-email">
                <span>Email Address <em className="contact-required-marker" aria-hidden="true">*</em></span>
                <input id="contact-email" data-field="email" name="Email address" type="email" placeholder=" " autoComplete="email" inputMode="email" maxLength="254" required aria-required="true" aria-invalid={Boolean(fieldErrors.email)} aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined} />
                {fieldErrors.email && <p id="contact-email-error" className="contact-field-error">{fieldErrors.email}</p>}
              </label>
              <div className="contact-field-phone contact-phone-field">
                <label className="contact-phone-label" htmlFor="contact-phone">
                  Phone Number <em className="contact-optional-label">(optional)</em>
                </label>
                <div
                  className={`contact-phone-control${fieldErrors.phone ? ' is-invalid' : ''}`}
                  data-no-translate
                  dir="ltr"
                >
                  <PhoneInput
                    id="contact-phone"
                    data-field="phone"
                    value={phoneValue}
                    onChange={setPhoneValue}
                    defaultCountry="BH"
                    countryOptionsOrder={['BH', 'AE', 'SA', 'QA', 'KW', 'OM', '|', '...']}
                    addInternationalOption={false}
                    limitMaxLength
                    labels={isArabic ? arabicPhoneLabelsWithCodes : englishPhoneLabelsWithCodes}
                    flagComponent={CountryCallingCode}
                    placeholder=" "
                    autoComplete="tel"
                    aria-invalid={Boolean(fieldErrors.phone)}
                    aria-describedby={fieldErrors.phone ? 'contact-phone-error' : undefined}
                  />
                  <input type="hidden" name="Phone number" value={phoneValue || ''} />
                </div>
                {fieldErrors.phone && <p id="contact-phone-error" className="contact-field-error">{fieldErrors.phone}</p>}
              </div>
              <label className="contact-field-company">
                <span>Company Name <em className="contact-optional-label">(optional)</em></span>
                <input name="Company name" type="text" placeholder=" " autoComplete="organization" maxLength="120" />
              </label>
              <div className="contact-purpose" role="radiogroup" aria-labelledby="contact-purpose-label">
                <span className="contact-purpose-label" id="contact-purpose-label">I would like to:</span>
                <label>
                  <input type="radio" name="Contact purpose" value="inquiry" checked={contactPurpose === 'inquiry'} onChange={handlePurposeChange} />
                  <span className="contact-purpose-control" aria-hidden="true" />
                  <span>Inquire</span>
                </label>
                <label>
                  <input type="radio" name="Contact purpose" value="quote" checked={contactPurpose === 'quote'} onChange={handlePurposeChange} />
                  <span className="contact-purpose-control" aria-hidden="true" />
                  <span>Get a Quote</span>
                </label>
              </div>
              <label className="contact-field-full contact-field-select">
                <span>
                  {contactPurpose === 'quote'
                    ? 'What would you like a quote for?'
                    : 'What would you like to inquire about?'}{' '}
                  <em className="contact-required-marker" aria-hidden="true">*</em>
                </span>
                <select
                  id="contact-interest"
                  data-field="interest"
                  name="Interest"
                  value={selectedCategory}
                  required
                  aria-required="true"
                  aria-invalid={Boolean(fieldErrors.interest)}
                  aria-describedby={fieldErrors.interest ? 'contact-interest-error' : undefined}
                  onInput={handleInterestChange}
                  onChange={handleInterestChange}
                >
                  <option value="" disabled hidden />
                  {contactPurpose === 'inquiry' ? (
                    <>
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="" disabled aria-hidden="true">──────────────</option>
                      <option value="AEC Software & Licensing">AEC Software & Licensing</option>
                      <option value="IT & Hardware Supply">IT & Hardware Supply</option>
                      <option value="3D Laser Scanning">3D Laser Scanning</option>
                      <option value="Ground Penetrating Radar">Ground Penetrating Radar</option>
                      <option value="Cybersecurity & Surveillance">Cybersecurity & Surveillance</option>
                      <option value="Digital Solutions & AI">Digital Solutions & AI</option>
                      <option value="" disabled aria-hidden="true">──────────────</option>
                      <option value="Careers">Careers</option>
                    </>
                  ) : (
                    <>
                      {quotePartnerCategories.map((category) => (
                        <option key={category} value={category} data-no-translate>
                          {category}
                        </option>
                      ))}
                      <option value="" disabled aria-hidden="true">──────────────</option>
                      {quoteSolutionCategories.map((category) => (
                        <option key={category} value={category}>{category}</option>
                      ))}
                    </>
                  )}
                </select>
                {fieldErrors.interest && <p id="contact-interest-error" className="contact-field-error">{fieldErrors.interest}</p>}
              </label>
              <label className="contact-field-full">
                <span>Your Message <em className="contact-required-marker" aria-hidden="true">*</em></span>
                <textarea id="contact-message" data-field="message" name="Message" placeholder=" " rows="5" minLength={MESSAGE_MIN_LENGTH} maxLength={MESSAGE_MAX_LENGTH} required aria-required="true" aria-invalid={Boolean(fieldErrors.message)} aria-describedby={`contact-message-limit${fieldErrors.message ? ' contact-message-error' : ''}`} />
                <div id="contact-message-limit" className="contact-message-meta">
                  <span>20–4,000 characters</span>
                  <span aria-live="polite">{messageLength.toLocaleString('en-US')} / {MESSAGE_MAX_LENGTH.toLocaleString('en-US')}</span>
                </div>
                {fieldErrors.message && <p id="contact-message-error" className="contact-field-error">{fieldErrors.message}</p>}
              </label>
              <TurnstileWidget
                onTokenChange={(token) => {
                  setTurnstileToken(token);
                  if (token) {
                    setSubmissionStatus((status) => (status === 'security' ? 'idle' : status));
                  }
                }}
                onStatusChange={setTurnstileStatus}
                resetSignal={turnstileResetSignal}
              />
              {submissionStatus !== 'idle' && submissionStatus !== 'sending' && (
                <p
                  className={`contact-form-status${
                    submissionStatus === 'success' ? ' is-success' : ' is-error'
                  }`}
                  role={submissionStatus === 'success' ? 'status' : 'alert'}
                  aria-live="polite"
                >
                  {submissionStatus === 'success'
                    ? 'Your message has been sent successfully.'
                    : submissionStatus === 'validation'
                      ? 'Please complete the required fields and correct any highlighted errors.'
                      : submissionStatus === 'security'
                        ? turnstileStatus === 'loading'
                          ? 'Please wait for the security check to finish and try again.'
                          : turnstileStatus === 'error'
                            ? 'The security check could not load. Check your connection or content blocker and try again.'
                            : 'Please complete the security check and try again.'
                        : 'Your message could not be sent. Please try again.'}
                </p>
              )}
              <button
                className="contact-submit"
                type="submit"
                disabled={submissionStatus === 'sending'}
              >
                {submissionStatus === 'sending' ? 'Sending...' : 'Send'}
              </button>
              <p className="contact-form-privacy">
                By sending this form, you acknowledge that we will use your information to respond
                to your enquiry as described in our <a href="/privacy-policy">Privacy Policy</a>.
              </p>
            </form>
          </div>

          <div className="contact-location">
            <h2 className="site-heading-small">Find Us</h2>
            <span className="about-title-rule" aria-hidden="true" />

            <div className="contact-location-map-row">
              <div className="contact-map-card" aria-label="Map showing Salahuddin Softtech Solutions in Manama">
                <iframe
                  title="Salahuddin Softtech Solutions location map"
                  src={mapsEmbedSrc}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>

              <address className="contact-address-card">
                <div className="contact-address-row">
                  <MapPin aria-hidden="true" size={26} strokeWidth={1.6} />
                  <p>
                    Suite 35,<br />
                    Salahuddin Center 100,<br />
                    Road 402, Block 304,<br />
                    P.O. Box 846 Manama,<br />
                    Kingdom of Bahrain
                  </p>
                </div>
                <div className="contact-address-row">
                  <Clock aria-hidden="true" size={23} strokeWidth={1.6} />
                  <p>
                    Sunday-Thursday<br />
                    9:00-5:00
                  </p>
                </div>
              </address>
            </div>

            <div className="contact-direct-card">
              <h2 className="site-heading-small">Or Contact Us Directly</h2>
              <span className="about-title-rule" aria-hidden="true" />
              <div className="contact-direct-row">
                <a href="tel:+97317273030">
                  <Phone aria-hidden="true" size={22} strokeWidth={1.7} />
                  <span dir="ltr">+973 17273030</span>
                </a>
                <a href={`mailto:${contactEmail}`}>
                  <Mail aria-hidden="true" size={22} strokeWidth={1.7} />
                  <span dir="ltr">{contactEmail}</span>
                </a>
                <a href="fax:+97317272300">
                  <Printer aria-hidden="true" size={22} strokeWidth={1.7} />
                  <span dir="ltr">+973 17272300</span>
                </a>
              </div>
            </div>

            <div className="contact-location-actions">
              <a href={`mailto:${contactEmail}?subject=${encodeURIComponent('Callback request')}`}>
                <Headphones aria-hidden="true" size={20} strokeWidth={1.7} />
                Request a Callback
                <ArrowRight aria-hidden="true" size={18} strokeWidth={1.7} />
              </a>
              <a
                href="/docs/SSS%20-%20Company%20Profile.pdf"
                target="_blank"
                rel="noreferrer"
              >
                <FileText aria-hidden="true" size={20} strokeWidth={1.7} />
                Download Company Profile
                <ArrowRight aria-hidden="true" size={18} strokeWidth={1.7} />
              </a>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
