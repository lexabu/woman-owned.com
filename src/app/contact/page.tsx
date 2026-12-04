import { ChevronRight, Mail } from 'lucide-react';
import { mailtoHref } from '@/lib/mailto';
import { pageMetadata } from '@/lib/seo';
import { APP_CONFIG } from '@/utils/constants';

export const metadata = pageMetadata({
  title: 'Contact Us | Woman-Owned',
  description: 'Questions, partnerships or listing updates? Get in touch with the Woman-Owned team.',
  path: '/contact',
});

const TOPICS = [
  { title: 'Business listings', detail: 'Questions or updates about a listing' },
  { title: 'Partnerships', detail: 'Collaboration and sponsorship opportunities' },
  { title: 'Technical support', detail: 'Website issues or feature requests' },
  { title: 'Press and feedback', detail: 'Media questions and anything else' },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Contact Us
          </h1>
          <p className="text-xl text-gray-600">
            We&apos;d love to hear from you. Email is the way to reach us.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8">
          <a
            href={mailtoHref('Question for Woman-Owned')}
            className="w-full bg-coral-500 hover:bg-coral-600 text-white font-semibold py-4 px-6 rounded-lg transition-colors flex items-center justify-center"
          >
            <Mail className="h-5 w-5 mr-2" aria-hidden="true" />
            Email Us
          </a>
          <p className="text-sm text-gray-500 mt-3 text-center">
            Or write from any email account to
            <span className="block font-medium text-gray-700">{APP_CONFIG.CONTACT_EMAIL}</span>
          </p>

          <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-2">Pick a topic</h2>
          <ul className="divide-y divide-gray-200">
            {TOPICS.map(({ title, detail }) => (
              <li key={title}>
                <a href={mailtoHref(title)} className="flex items-center justify-between gap-4 py-4 group">
                  <span>
                    <span className="block font-medium text-gray-900 group-hover:text-coral-600">{title}</span>
                    <span className="block text-sm text-gray-500">{detail}</span>
                  </span>
                  <ChevronRight className="h-5 w-5 flex-shrink-0 text-gray-400" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
