import { APP_CONFIG } from '@/utils/constants';

/** A mailto link to the directory inbox with the subject and body already filled in. */
export const mailtoHref = (subject: string, body?: string): string => {
  const params = [`subject=${encodeURIComponent(subject)}`];
  if (body) params.push(`body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`);
  return `mailto:${APP_CONFIG.CONTACT_EMAIL}?${params.join('&')}`;
};
