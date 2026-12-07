import PageBanner from '../components/PageBanner';
import ContactSection from '../components/ContactSection';
import PaymentSection from '../components/PaymentSection';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function Contact() {
  useDocumentTitle('Contact Us');
  return (
    <div>
      <PageBanner
        badge="24/7 Dispatch Desk"
        title="Contact Us"
        subtitle="Reach our team anytime for instant cab availability, airport transfer coordination, or corporate fleet enquiries."
        breadcrumb="Contact Us"
      />
      <ContactSection />
      <PaymentSection />
    </div>
  );
}
