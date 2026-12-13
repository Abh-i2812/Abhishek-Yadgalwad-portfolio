import { PORTFOLIO_OWNER } from '../data/portfolioData';

interface ContactEmailDetails {
  name?: string;
  email?: string;
  topic?: string;
  subject?: string;
  message?: string;
}

export function createGmailComposeUrl({
  name,
  email,
  topic,
  subject,
  message,
}: ContactEmailDetails = {}) {
  const body = [
    'Hi Abhishek,',
    '',
    message?.trim() || 'I would like to get in touch.',
    '',
    ...(topic ? [`Topic: ${topic}`] : []),
    ...(name ? [`Name: ${name.trim()}`] : []),
    ...(email ? [`Reply to: ${email.trim()}`] : []),
  ].join('\n');
  const url = new URL('https://mail.google.com/mail/');
  url.searchParams.set('view', 'cm');
  url.searchParams.set('fs', '1');
  url.searchParams.set('to', PORTFOLIO_OWNER.contactEmail);
  url.searchParams.set('su', subject?.trim() || 'Hello from your portfolio');
  url.searchParams.set('body', body);
  return url.toString();
}
