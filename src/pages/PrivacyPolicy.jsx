import '../../app.css';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

const policySections = [
  ['who-we-are', '1. Who we are'],
  ['information-we-collect', '2. Information we collect'],
  ['how-we-use-information', '3. How we use information'],
  ['lawful-reasons', '4. Lawful reasons for processing'],
  ['required-information', '5. Required and optional information'],
  ['sharing-information', '6. Who we share information with'],
  ['resend', '7. Email delivery through Resend'],
  ['international-transfers', '8. International transfers'],
  ['retention', '9. How long we keep information'],
  ['security', '10. How we protect information'],
  ['rights', '11. Your rights'],
  ['cookies', '12. Cookies and third-party services'],
  ['children', '13. Children’s information'],
  ['external-links', '14. External links'],
  ['changes', '15. Changes to this policy'],
  ['contact', '16. Contact us'],
];

function PolicySection({ id, title, children }) {
  return (
    <section className="privacy-section" id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      {children}
    </section>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <div className="privacy-page">
      <Navbar isVisible />

      <main>
        <header className="privacy-hero">
          <div className="site-breadcrumb">
            <a href="/">Home</a> / <span>Privacy Policy</span>
          </div>

          <div className="privacy-hero-grid">
            <div>
              <span className="privacy-eyebrow">Your information</span>
              <h1 className="site-page-title">Privacy Policy</h1>
              <p className="site-page-tagline">Clear information about how we handle your data.</p>
              <p className="site-page-intro">
                This policy explains what personal information Salahuddin Softtech Solutions
                collects through this website, why we use it, who may receive it, and the choices
                available to you.
              </p>
            </div>

            <div className="privacy-hero-meta" aria-label="Policy information">
              <span>Effective date</span>
              <strong>25 July 2026</strong>
              <span>Last updated</span>
              <strong>25 July 2026</strong>
            </div>
          </div>
        </header>

        <div className="privacy-layout">
          <aside className="privacy-toc" aria-labelledby="privacy-contents-title">
            <h2 id="privacy-contents-title">On this page</h2>
            <ol>
              {policySections.map(([id, title]) => (
                <li key={id}>
                  <a href={`#${id}`}>{title}</a>
                </li>
              ))}
            </ol>
          </aside>

          <article className="privacy-policy-content">
            <div className="privacy-summary">
              <strong>In brief</strong>
              <p>
                We use the information you provide to respond to your enquiry and manage any
                resulting business relationship. We do not sell personal information and do not
                use contact-form submissions for unrelated marketing.
              </p>
            </div>

            <PolicySection id="who-we-are" title="1. Who we are">
              <p>
                Salahuddin Softtech Solutions (“SSS”, “we”, “us” or “our”) is a technology
                company based in the Kingdom of Bahrain. For personal information collected
                through this website, SSS determines why and how that information is processed
                and acts as the data controller.
              </p>
              <address>
                Salahuddin Softtech Solutions
                <br />
                Flat 208, Salahuddin Centre
                <br />
                P.O. Box 846, Manama
                <br />
                Kingdom of Bahrain
              </address>
            </PolicySection>

            <PolicySection id="information-we-collect" title="2. Information we collect">
              <h3>Information you provide</h3>
              <p>When you use our contact form, we may collect:</p>
              <ul>
                <li>your full name;</li>
                <li>your email address;</li>
                <li>your phone number;</li>
                <li>your company name;</li>
                <li>the service or type of enquiry you select; and</li>
                <li>the contents of your message and any information you choose to include.</li>
              </ul>

              <h3>Information collected when you visit</h3>
              <p>
                Our website and hosting infrastructure may automatically process limited technical
                information needed to deliver and secure the website. This may include your IP
                address, browser and device type, operating system, referring page, requested
                pages, and the date and time of a request.
              </p>
              <p>
                We do not currently use advertising trackers or website analytics tools. If that
                changes, we will update this policy and introduce any notice or consent controls
                required by applicable law.
              </p>
            </PolicySection>

            <PolicySection id="how-we-use-information" title="3. How we use information">
              <p>We use personal information only where it is relevant to:</p>
              <ul>
                <li>receive, review and respond to enquiries;</li>
                <li>prepare quotations or discuss requested products and services;</li>
                <li>route an enquiry to the appropriate SSS team member;</li>
                <li>respond to support, callback and security-assessment requests;</li>
                <li>review careers-related messages;</li>
                <li>maintain appropriate records of business correspondence;</li>
                <li>protect the website, our email systems and users against spam or misuse;</li>
                <li>establish, exercise or defend legal rights; and</li>
                <li>meet legal, regulatory and accounting obligations.</li>
              </ul>
              <p>
                We do not make decisions about you solely through automated processing, and we do
                not sell or rent contact-form information.
              </p>
            </PolicySection>

            <PolicySection id="lawful-reasons" title="4. Lawful reasons for processing">
              <p>
                Depending on the nature of your enquiry, we process personal information because:
              </p>
              <ul>
                <li>you have asked us to take steps before entering into a contract;</li>
                <li>
                  it is in our legitimate interests to respond to genuine enquiries, operate our
                  website securely and manage our business, provided those interests do not
                  conflict with your rights;
                </li>
                <li>processing is necessary to comply with a legal obligation; or</li>
                <li>you have given clear consent where consent is required.</li>
              </ul>
              <p>
                Where we rely on consent, you may withdraw it by contacting us. Withdrawal does
                not affect processing that was lawful before consent was withdrawn.
              </p>
            </PolicySection>

            <PolicySection id="required-information" title="5. Required and optional information">
              <p>
                Your full name, email address, enquiry category and message are required so that
                we can understand and respond to your request. Your phone number and company name
                are optional.
              </p>
              <p>
                If you do not provide the required fields, the website cannot send your enquiry.
                Please do not include passwords, payment-card information, health information,
                government identification numbers or other sensitive personal information in the
                message field.
              </p>
            </PolicySection>

            <PolicySection id="sharing-information" title="6. Who we share information with">
              <p>We may disclose personal information only where reasonably necessary to:</p>
              <ul>
                <li>
                  SSS employees and authorised contractors who need it to handle your enquiry;
                </li>
                <li>
                  service providers that host, secure, maintain or support our website and email
                  systems;
                </li>
                <li>
                  Resend, which processes and delivers contact-form email on our behalf;
                </li>
                <li>
                  Cloudflare, which provides the Turnstile service used to protect the contact
                  form against automated abuse;
                </li>
                <li>
                  Google, when you load or interact with the embedded Google Map on our contact
                  page;
                </li>
                <li>
                  professional advisers, insurers, auditors or authorities where necessary to
                  protect our rights or comply with law; and
                </li>
                <li>
                  another organisation involved in a genuine restructuring, merger or transfer of
                  our business, subject to appropriate confidentiality and legal safeguards.
                </li>
              </ul>
              <p>
                We require service providers acting on our behalf to process information only for
                the agreed service and to protect it appropriately.
              </p>
            </PolicySection>

            <PolicySection id="resend" title="7. Email delivery through Resend">
              <p>
                We use Resend, operated by Plus Five Five, Inc., to deliver messages submitted
                through the website to our business inbox. Resend processes information on our
                behalf as an email service provider. This processing may include your email
                address, name, message content, enquiry category, email subject, sender and
                recipient details, and delivery-event information.
              </p>
              <p>
                Resend states that its primary processing operations take place in the United
                States and that it uses authorised subprocessors to provide its service. Resend
                ordinarily retains email data for 30 days on its standard plans. We do not use
                Resend’s marketing, email-open tracking or link-tracking features for website
                contact enquiries.
              </p>
              <p>
                You can read Resend’s{' '}
                <a href="https://resend.com/legal/privacy-policy" target="_blank" rel="noreferrer">
                  Privacy Policy
                </a>
                ,{' '}
                <a href="https://resend.com/legal/dpa" target="_blank" rel="noreferrer">
                  Data Processing Addendum
                </a>{' '}
                and{' '}
                <a href="https://resend.com/legal/subprocessors" target="_blank" rel="noreferrer">
                  Subprocessor List
                </a>
                .
              </p>
            </PolicySection>

            <PolicySection id="international-transfers" title="8. International transfers">
              <p>
                Some providers that support this website operate outside the Kingdom of Bahrain.
                In particular, contact-form information processed through Resend is transferred to
                and primarily processed in the United States. Google and our eventual hosting
                provider may also process technical information in other countries.
              </p>
              <p>
                Where personal information is transferred outside Bahrain, we take steps required
                by applicable law to ensure an appropriate level of protection. Depending on the
                circumstances, these measures may include contractual safeguards, commitments
                from the service provider, restricted access, and consent or regulatory approval
                where required.
              </p>
            </PolicySection>

            <PolicySection id="retention" title="9. How long we keep information">
              <p>We retain information only for as long as it is reasonably needed:</p>
              <ul>
                <li>
                  general contact enquiries are normally retained for up to 24 months after our
                  last meaningful communication;
                </li>
                <li>
                  careers-related enquiries are normally retained for up to 12 months unless a
                  longer period is agreed or legally required;
                </li>
                <li>
                  if an enquiry results in a customer, supplier or contractual relationship,
                  related records may be kept for the duration of that relationship and for any
                  additional period required for accounting, legal claims or regulatory
                  obligations;
                </li>
                <li>
                  technical and security logs are kept only for the period reasonably needed for
                  security, troubleshooting and service operation; and
                </li>
                <li>
                  Resend ordinarily retains email data for 30 days on its standard plans, subject
                  to its own legal and security obligations.
                </li>
              </ul>
              <p>
                When information is no longer required, we take reasonable steps to delete,
                anonymise or securely dispose of it.
              </p>
            </PolicySection>

            <PolicySection id="security" title="10. How we protect information">
              <p>
                We use reasonable technical and organisational measures designed to protect
                personal information against unauthorised access, loss, misuse, alteration or
                disclosure. These measures include limiting access to personnel who need the
                information, protecting accounts and credentials, using encrypted connections,
                applying server-side form controls, and selecting service providers with relevant
                security commitments.
              </p>
              <p>
                No website, internet transmission or electronic storage system can be guaranteed
                to be completely secure. Please avoid submitting confidential or sensitive
                information that is not necessary for your enquiry.
              </p>
            </PolicySection>

            <PolicySection id="rights" title="11. Your rights">
              <p>
                Subject to the Bahrain Personal Data Protection Law and any applicable
                limitations, you may have the right to:
              </p>
              <ul>
                <li>ask whether we process personal information about you;</li>
                <li>request access to information we hold about you;</li>
                <li>request correction of inaccurate or incomplete information;</li>
                <li>
                  request that unlawful information be blocked, erased or no longer processed;
                </li>
                <li>object to processing that may cause unwarranted material or moral harm;</li>
                <li>object to direct marketing free of charge; and</li>
                <li>withdraw consent where processing is based on consent.</li>
              </ul>
              <p>
                To exercise a right, email{' '}
                <a href="mailto:info@salahuddinss.com.bh">info@salahuddinss.com.bh</a>. We may ask
                for information reasonably necessary to confirm your identity and locate the
                relevant records. You may also lodge a complaint with Bahrain’s{' '}
                <a href="https://www.pdp.gov.bh/" target="_blank" rel="noreferrer">
                  Personal Data Protection Authority
                </a>
                .
              </p>
            </PolicySection>

            <PolicySection id="cookies" title="12. Cookies and third-party services">
              <p>
                SSS does not currently use advertising cookies or website analytics cookies. Our
                hosting provider may use strictly necessary technologies or server logs to deliver
                and secure the website.
              </p>
              <p>
                The contact page includes an embedded Google Map. When the map loads, your browser
                connects directly to Google. Google may receive technical information such as your
                IP address, browser and device information, the page URL and interactions with the
                map, and may use cookies or similar technologies according to the{' '}
                <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">
                  Google Privacy Policy
                </a>
                .
              </p>
              <p>
                You can manage or block cookies through your browser settings, although blocking
                certain technologies may affect third-party features such as the map.
              </p>
            </PolicySection>

            <PolicySection id="children" title="13. Children’s information">
              <p>
                This website provides business-to-business information and is not directed to
                children. We do not knowingly request personal information from anyone under 18.
                If you believe a child has submitted personal information, please contact us so
                that we can review and, where appropriate, delete it.
              </p>
            </PolicySection>

            <PolicySection id="external-links" title="14. External links">
              <p>
                This website may link to websites operated by manufacturers, partners or other
                third parties. Their privacy practices are governed by their own policies. We
                encourage you to review those policies before providing personal information to an
                external website.
              </p>
            </PolicySection>

            <PolicySection id="changes" title="15. Changes to this policy">
              <p>
                We may update this policy when our website, service providers or legal obligations
                change. The revised version will be published on this page and identified by a new
                “Last updated” date. Material changes may also be highlighted elsewhere on the
                website where appropriate.
              </p>
            </PolicySection>

            <PolicySection id="contact" title="16. Contact us">
              <p>
                Questions, concerns and requests concerning this policy or your personal
                information can be sent to:
              </p>
              <address>
                Salahuddin Softtech Solutions
                <br />
                Email: <a href="mailto:info@salahuddinss.com.bh">info@salahuddinss.com.bh</a>
                <br />
                Telephone: <a href="tel:+97317273030">+973 1727 3030</a>
                <br />
                Flat 208, Salahuddin Centre, P.O. Box 846, Manama, Kingdom of Bahrain
              </address>
            </PolicySection>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
}
