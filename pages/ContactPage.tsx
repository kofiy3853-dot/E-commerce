import React from 'react';

const ContactPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-surface p-8 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold text-on-surface mb-6 text-center">Contact Us</h1>
        <p className="text-lg text-on-surface-secondary text-center mb-8">
          Have questions? We'd love to hear from you.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-center mb-8">
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold text-primary mb-2">Email Support</h2>
            <p>For general inquiries, support, or feedback, please email us.</p>
            <a href="mailto:support@marketai.com" className="font-medium text-primary-hover hover:underline">
              support@marketai.com
            </a>
          </div>
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold text-primary mb-2">Business Inquiries</h2>
            <p>For partnerships and business-related questions, contact our business team.</p>
            <a href="mailto:business@marketai.com" className="font-medium text-primary-hover hover:underline">
              business@marketai.com
            </a>
          </div>
        </div>
        
        {/* Admin Contact Section */}
        <div className="p-6 border rounded-lg text-center bg-slate-50">
          <h2 className="text-xl font-semibold text-primary mb-2">Site Administrator</h2>
          <p className="text-on-surface-secondary">For escalations or to report a major issue, you can reach the site administrator directly.</p>
          <div className="mt-2 space-y-1">
            <p>
              <strong>Email: </strong>
              <a href="mailto:admin@marketai.com" className="font-medium text-primary-hover hover:underline">
                admin@marketai.com
              </a>
            </p>
            <p>
              <strong>Social: </strong>
              <a href="#" className="font-medium text-primary-hover hover:underline">
                @MarketAI_Admin
              </a>
            </p>
          </div>
        </div>

         <div className="mt-8 text-center text-sm text-on-surface-secondary">
            <p>Please note: MarketAI is a fictional platform for demonstration purposes.</p>
         </div>
      </div>
    </div>
  );
};

export default ContactPage;