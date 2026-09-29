import '../../app.css';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

const termsSections = [
  ['about-these-terms', '1. About these terms'],
  ['using-the-website', '2. Using this website'],
  ['website-information', '3. Website information'],
  ['business-terms', '4. Products, services and quotations'],
  ['intellectual-property', '5. Intellectual property'],
  ['third-party-materials', '6. Third-party names and materials'],
  ['external-services', '7. External links and services'],
  ['messages-and-privacy', '8. Messages and privacy'],
  ['availability-and-security', '9. Availability and security'],
  ['disclaimers-and-liability', '10. Disclaimers and liability'],
  ['changes', '11. Changes to these terms'],
  ['governing-law', '12. Governing law and contact'],
];

function TermsSection({ id, title, children }) {
  return (
    <section className="privacy-section" id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      {children}
    </section>
  );
}

export default function TermsOfUsePage() {
  return (
    <div className="privacy-page legal-page">
      <Navbar isVisible />

      <main>
        <header className="privacy-hero">
          <div className="site-breadcrumb">
            <a href="/">Home</a> / <span>Terms of Use</span>
          </div>

          <div className="privacy-hero-grid">
            <div>
              <span className="privacy-eyebrow">Website terms</span>
              <h1 className="site-page-title">Terms of Use</h1>
              <p className="site-page-tagline">The conditions for using this website.</p>
              <p className="site-page-intro">
                These terms explain how you may use the Salahuddin Softtech Solutions website and
                the limits that apply to its content and availability.
              </p>
            </div>

            <div className="privacy-hero-meta" aria-label="Terms information">
              <span>Effective date</span>
              <strong>25 July 2026</strong>
              <span>Last updated</span>
              <strong>25 July 2026</strong>
            </div>
          </div>
        </header>

        <div className="privacy-layout">
          <aside className="privacy-toc" aria-labelledby="terms-contents-title">
            <h2 id="terms-contents-title">On this page</h2>
            <ol>
              {termsSections.map(([id, title]) => (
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
                You may use this website for lawful business and informational purposes. Website
                content is not a binding quotation or contract, and you may not copy, disrupt or
                misuse the website.
              </p>
            </div>

            <TermsSection id="about-these-terms" title="1. About these terms">
              <p>
                This website is operated by Salahuddin Softtech Solutions (“SSS”, “we”, “us” or
                “our”), a technology company based in the Kingdom of Bahrain.
              </p>
              <p>
                By accessing or using this website, you agree to these Terms of Use. If you do not
                agree, please do not use the website. These terms apply only to the website and do
                not replace the separate commercial terms governing products or services supplied
                by SSS.
              </p>
            </TermsSection>

            <TermsSection id="using-the-website" title="2. Using this website">
              <p>
                You may view and use the website for lawful personal or business purposes,
                including learning about SSS, reviewing our capabilities and contacting us about a
                potential requirement.
              </p>
              <p>You must not:</p>
              <ul>
                <li>use the website in breach of any applicable law or another person’s rights;</li>
                <li>
                  attempt to gain unauthorised access to the website, its server, accounts or
                  connected systems;
                </li>
                <li>
                  introduce malware, malicious code, automated attacks or any material intended to
                  damage or disrupt the website;
                </li>
                <li>
                  overload, probe, scan, test or circumvent the website’s security without our
                  prior written permission;
                </li>
                <li>
                  use automated tools to scrape, extract or reproduce substantial parts of the
                  website;
                </li>
                <li>misrepresent your identity or affiliation when contacting us; or</li>
                <li>
                  use website content to create a misleading impression that SSS endorses you,
                  your organisation or your products.
                </li>
              </ul>
            </TermsSection>

            <TermsSection id="website-information" title="3. Website information">
              <p>
                We aim to keep the website useful and accurate, but its content is provided for
                general information. Product features, compatibility, licensing models,
                manufacturer relationships, service coverage, availability and other details may
                change.
              </p>
              <p>
                You should not rely on the website as technical, legal, financial or other
                professional advice. Please contact us for information specific to your
                organisation, project, systems or intended use.
              </p>
            </TermsSection>

            <TermsSection id="business-terms" title="4. Products, services and quotations">
              <p>
                Nothing on this website is a binding offer, quotation, guarantee of availability
                or commitment to supply a particular product or service. A request submitted
                through the website does not create a customer, supplier, advisory or contractual
                relationship.
              </p>
              <p>
                Any purchase, licence, subscription, project, installation, support arrangement or
                other engagement is subject to the applicable quotation, proposal, purchase order,
                manufacturer or publisher terms, licence terms, statement of work, service
                agreement or signed contract. If those terms conflict with this page, the terms
                governing that engagement will take priority for that engagement.
              </p>
            </TermsSection>

            <TermsSection id="intellectual-property" title="5. Intellectual property">
              <p>
                Unless stated otherwise, SSS owns or is authorised to use the website’s design,
                layout, text, graphics, illustrations, photographs, software and other original
                content. That material is protected by applicable copyright, trademark and other
                intellectual-property laws.
              </p>
              <p>
                You may view the website and print or save a reasonable extract for your own
                internal, non-commercial reference. You may not reproduce, republish, modify,
                distribute, sell, license, frame or commercially exploit website content without
                our prior written permission or another lawful basis.
              </p>
            </TermsSection>

            <TermsSection id="third-party-materials" title="6. Third-party names and materials">
              <p>
                Product names, logos, trademarks, images and other materials belonging to
                manufacturers, publishers, partners or customers remain the property of their
                respective owners. Their appearance on this website does not transfer any rights
                to you.
              </p>
              <p>
                References to third-party organisations describe relevant products,
                relationships or experience. They should not be interpreted as a broader
                endorsement, warranty or continuing partnership unless expressly stated.
              </p>
            </TermsSection>

            <TermsSection id="external-services" title="7. External links and services">
              <p>
                The website may link to or embed services operated by third parties, including
                manufacturer websites, social platforms and Google Maps. We provide these features
                for convenience and do not control their content, security, availability or
                privacy practices.
              </p>
              <p>
                Visiting an external website or using an embedded service is subject to that
                provider’s own terms and policies. A link does not necessarily mean that SSS
                endorses all content, products or opinions available through that service.
              </p>
            </TermsSection>

            <TermsSection id="messages-and-privacy" title="8. Messages and privacy">
              <p>
                Information submitted through our contact form must be accurate and lawful. Do not
                send passwords, payment-card details, harmful code, confidential information you
                are not authorised to disclose, or unnecessary sensitive personal information.
              </p>
              <p>
                We handle personal information as described in our{' '}
                <a href="/privacy-policy">Privacy Policy</a>. Unless we have separately agreed to a
                confidentiality obligation, sending a message through the website does not by
                itself create a confidential, fiduciary or advisory relationship.
              </p>
            </TermsSection>

            <TermsSection id="availability-and-security" title="9. Availability and security">
              <p>
                We may update, suspend, restrict or withdraw any part of the website without
                notice, including for maintenance, security or operational reasons. We do not
                promise that the website will always be available, uninterrupted or free from
                errors.
              </p>
              <p>
                We take reasonable steps to protect the website, but internet services cannot be
                guaranteed to be completely secure or free from harmful components. You are
                responsible for using appropriate device, browser, network and malware
                protections.
              </p>
            </TermsSection>

            <TermsSection id="disclaimers-and-liability" title="10. Disclaimers and liability">
              <p>
                To the fullest extent permitted by applicable law, the website and its content are
                provided on an “as available” basis without warranties about completeness,
                accuracy, availability, fitness for a particular purpose or non-infringement.
              </p>
              <p>
                To the fullest extent permitted by applicable law, SSS will not be liable for
                indirect or consequential loss, loss of profit, revenue, business, opportunity,
                data or goodwill arising solely from access to, reliance on, or inability to use
                this website or an external website linked from it.
              </p>
              <p>
                Nothing in these terms excludes or limits liability that cannot lawfully be
                excluded or limited. Any liability connected with products or services supplied
                by SSS is governed by the applicable commercial agreement rather than this
                website-only limitation.
              </p>
            </TermsSection>

            <TermsSection id="changes" title="11. Changes to these terms">
              <p>
                We may revise these terms when the website, our services or legal requirements
                change. The revised terms will be published on this page with an updated date.
                Continued use of the website after a revision means the revised terms apply from
                their effective date.
              </p>
            </TermsSection>

            <TermsSection id="governing-law" title="12. Governing law and contact">
              <p>
                These terms and any non-contractual dispute arising from use of this website are
                governed by the laws of the Kingdom of Bahrain. Subject to any mandatory legal
                rights or procedures, the courts of the Kingdom of Bahrain will have jurisdiction
                over such disputes.
              </p>
              <p>Questions about these terms may be sent to:</p>
              <address>
                Salahuddin Softtech Solutions
                <br />
                Email: <a href="mailto:info@salahuddinss.com.bh">info@salahuddinss.com.bh</a>
                <br />
                Telephone: <a href="tel:+97317273030">+973 1727 3030</a>
                <br />
                Flat 208, Salahuddin Centre, P.O. Box 846, Manama, Kingdom of Bahrain
              </address>
            </TermsSection>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
}
