import { Mail } from 'lucide-react';
import { mailtoHref } from '@/lib/mailto';
import { pageMetadata } from '@/lib/seo';
import { APP_CONFIG } from '@/utils/constants';

export const metadata = pageMetadata({
  title: 'Submit Your Business | Woman-Owned',
  description: 'Submit your women-owned business to be listed in the Woman-Owned directory.',
  path: '/submit',
});

const SUBJECT = 'Business submission: [your business name]';

const TEMPLATE = `Business name:
Website:
Owner name(s):
City and state:
Category:
What your business does:
Services offered:
Phone (optional):
Instagram or Facebook (optional):`;

export default function SubmitPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Submit Your Business
          </h1>
          <p className="text-xl text-gray-600">
            Email us your details to request a listing in our directory of women-owned businesses.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Send us these details</h2>
          <p className="text-gray-600 mb-6">
            The button opens a draft in your email app with this template filled in. Nothing is sent
            until you send it. We check each listing against the business&apos;s own website.
          </p>

          <pre className="whitespace-pre-wrap font-sans text-gray-700 bg-gray-50 border border-gray-200 rounded-lg p-4 mb-6">
            {TEMPLATE}
          </pre>

          <a
            href={mailtoHref(SUBJECT, TEMPLATE)}
            className="w-full bg-coral-500 hover:bg-coral-600 text-white font-semibold py-4 px-6 rounded-lg transition-colors flex items-center justify-center"
          >
            <Mail className="h-5 w-5 mr-2" aria-hidden="true" />
            Email Your Submission
          </a>
          <p className="text-sm text-gray-500 mt-3 text-center">
            No email app? Copy the template and send it to
            <span className="block font-medium text-gray-700">{APP_CONFIG.CONTACT_EMAIL}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
