import { Link } from 'react-router-dom';
import PageHeader from '../components/sections/PageHeader';
import { useSeo } from '../hooks/useSeo';

const UPDATED = '26 November 2026';

function LegalLayout({ title, children }) {
  return (
    <>
      <PageHeader
        title={title}
        description={`Last updated: ${UPDATED}`}
        breadcrumbs={[{ label: title }]}
      />

      <section className="bg-white py-16">
        <div className="container max-w-3xl">
          <div className="prose prose-slate max-w-none prose-headings:font-display prose-a:text-brand-600">
            {children}
          </div>
        </div>
      </section>
    </>
  );
}

function ContactLine() {
  return (
    <>
      use our <Link to="/contact">contact form</Link>
    </>
  );
}
export function PrivacyPolicy() {
  useSeo({
    title: 'Privacy Policy',
    path: '/privacy-policy',
    description:
      'How Matumm Tech collects, uses and protects personal information submitted through this website.',
  });

  return (
    <LegalLayout title="Privacy Policy">
      <p>
        This policy explains how Matumm Tech (“we”, “us”) handles personal
        information collected through matummtech.com.
      </p>

      <h2>Information we collect</h2>
      <p>
        When you submit our contact form we collect the details you provide:
        your name, email address, and optionally your company name, phone
        number, project budget, the service you are interested in, and your
        message. Our servers also process technical information such as your IP
        address, which is used briefly to protect the form from abuse.
      </p>

      <h2>How we use it</h2>
      <ul>
        <li>To respond to your enquiry and discuss your project.</li>
        <li>To keep a record of our communication with you.</li>
        <li>To protect our website against spam and misuse.</li>
      </ul>

      <p>
        We do not sell your personal information, and we do not use it for
        unrelated marketing without your permission.
      </p>

      <h2>Storage and security</h2>
      <p>
        Enquiries are stored in a secured database that only authorised staff
        can access. Data is transmitted over encrypted connections (HTTPS), and
        administrative access is protected by authentication.
      </p>

      <h2>Retention</h2>
      <p>
        We keep enquiries only as long as needed to handle them and maintain
        reasonable business records, normally no longer than two years, after
        which they are deleted. You can ask us to delete your data sooner.
      </p>

      <h2>Your rights</h2>
      <p>
        You may ask to access, correct or delete the personal information we
        hold about you. To make a request, <ContactLine />.
      </p>

      <h2>Cookies</h2>
      <p>
        This website does not use advertising or tracking cookies.
        Administrative sign-in uses temporary browser storage that is cleared
        when the browser session ends.
      </p>

      <h2>Changes</h2>
      <p>
        We may update this policy from time to time. The date at the top of this
        page shows when it was last changed.
      </p>
    </LegalLayout>
  );
}

export function Terms() {
  useSeo({
    title: 'Terms and Conditions',
    path: '/terms',
    description: 'Terms and conditions for using the Matumm Tech website.',
  });

  return (
    <LegalLayout title="Terms and Conditions">
      <p>
        By using matummtech.com you agree to these terms. If you do not agree,
        please do not use the website.
      </p>

      <h2>Use of the website</h2>
      <p>
        You may browse the website and contact us for legitimate business
        purposes. You must not attempt to disrupt the website, gain unauthorised
        access to any system, or submit unlawful, misleading or harmful content.
      </p>

      <h2>Content</h2>
      <p>
        Content on this website is provided for general information. It does
        not form an offer or contract. Specific services are provided only
        under a separate written agreement.
      </p>

      <h2>Intellectual property</h2>
      <p>
        The Matumm Tech name, logo, design and content of this website belong
        to Matumm Tech unless stated otherwise. You may not reuse them without
        permission.
      </p>

      <h2>Third-party links</h2>
      <p>
        The website may link to other websites. We are not responsible for
        their content or privacy practices.
      </p>

      <h2>Liability</h2>
      <p>
        We work to keep this website accurate and available, but we do not
        guarantee that it will always be error-free or uninterrupted. To the
        extent permitted by law, we are not liable for losses arising from use
        of the website.
      </p>

      <h2>Contact</h2>
      <p>
        For questions about these terms, <ContactLine />.
      </p>
    </LegalLayout>
  );
}