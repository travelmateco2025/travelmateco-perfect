import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service - Travel Mate Co',
  description: 'Terms of Service for Travel Mate Co - Our terms and conditions for using our website and services.',
};

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-700 py-20">
        <div className="container">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Terms of Service
            </h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto">
              Please read these terms carefully before using our website and services.
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-white">
        <div className="container max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <div className="bg-gray-50 p-6 rounded-xl mb-8">
              <p className="text-sm text-gray-600 mb-0">
                <strong>Last updated:</strong> January 2025
              </p>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Acceptance of Terms</h2>
            <p className="text-gray-600 mb-8">
              By accessing and using Travel Mate Co&apos;s website, you accept and agree to be bound by the terms and 
              provision of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Use License</h2>
            <p className="text-gray-600 mb-6">
              Permission is granted to temporarily download one copy of the materials on Travel Mate Co&apos;s website 
              for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer 
              of title, and under this license you may not:
            </p>
            <ul className="list-disc pl-6 text-gray-600 mb-8">
              <li>Modify or copy the materials</li>
              <li>Use the materials for any commercial purpose or for any public display</li>
              <li>Attempt to reverse engineer any software contained on the website</li>
              <li>Remove any copyright or other proprietary notations from the materials</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Product Information</h2>
            <p className="text-gray-600 mb-8">
              All product information, descriptions, and images are provided for informational purposes only. 
              Actual products may vary from images shown. We strive to provide accurate information but cannot 
              guarantee that all product details are completely accurate.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Third-Party Services</h2>
            <p className="text-gray-600 mb-8">
              Our products are sold through third-party platforms (primarily Amazon). When you purchase our products, 
              you are subject to the terms and conditions of those third-party platforms. We are not responsible 
              for the policies or practices of these third parties.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Disclaimer</h2>
            <p className="text-gray-600 mb-8">
              The materials on Travel Mate Co&apos;s website are provided on an &apos;as is&apos; basis. Travel Mate Co makes no 
              warranties, expressed or implied, and hereby disclaims and negates all other warranties including without 
              limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or 
              non-infringement of intellectual property or other violation of rights.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Limitations</h2>
            <p className="text-gray-600 mb-8">
              In no event shall Travel Mate Co or its suppliers be liable for any damages (including, without limitation, 
              damages for loss of data or profit, or due to business interruption) arising out of the use or inability 
              to use the materials on Travel Mate Co&apos;s website, even if Travel Mate Co or a Travel Mate Co authorized 
              representative has been notified orally or in writing of the possibility of such damage.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Accuracy of Materials</h2>
            <p className="text-gray-600 mb-8">
              The materials appearing on Travel Mate Co&apos;s website could include technical, typographical, or photographic 
              errors. Travel Mate Co does not warrant that any of the materials on its website are accurate, complete, 
              or current. Travel Mate Co may make changes to the materials contained on its website at any time without 
              notice.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Links</h2>
            <p className="text-gray-600 mb-8">
              Travel Mate Co has not reviewed all of the sites linked to our website and is not responsible for the 
              contents of any such linked site. The inclusion of any link does not imply endorsement by Travel Mate Co 
              of the site. Use of any such linked website is at the user&apos;s own risk.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Modifications</h2>
            <p className="text-gray-600 mb-8">
              Travel Mate Co may revise these terms of service for its website at any time without notice. By using 
              this website you are agreeing to be bound by the then current version of these terms of service.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Governing Law</h2>
            <p className="text-gray-600 mb-8">
              These terms and conditions are governed by and construed in accordance with the laws of the United States 
              and you irrevocably submit to the exclusive jurisdiction of the courts in that state or location.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Contact Information</h2>
            <p className="text-gray-600 mb-8">
              If you have any questions about these Terms of Service, please contact us:
            </p>
            <div className="bg-primary-50 p-6 rounded-xl">
              <p className="text-gray-700 mb-2">
                <strong>Email:</strong> travelmateco2025@gmail.com
              </p>
              <p className="text-gray-700">
                <strong>Instagram:</strong> @travel_mate_co
              </p>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-500">
                These Terms of Service may be updated from time to time. We will notify you of any changes by posting 
                the new Terms of Service on this page.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
