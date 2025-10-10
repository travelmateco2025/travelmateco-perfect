import { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with Travel Mate Co. We\'d love to hear from you about our products or any questions you may have.',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="container py-20">
        <div className="max-w-2xl mx-auto">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
