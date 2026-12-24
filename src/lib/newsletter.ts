// Buttondown newsletter config. Public by design (it is in the form URL);
// NEXT_PUBLIC_BUTTONDOWN_USERNAME can override or disable it at build time.
export const BUTTONDOWN_USERNAME = process.env.NEXT_PUBLIC_BUTTONDOWN_USERNAME ?? "adekugbe";

export type NewsletterConfig = { enabled: boolean; username: string; action: string };

export function getNewsletterConfig(username: string = BUTTONDOWN_USERNAME): NewsletterConfig {
  const u = username.trim();
  return {
    enabled: u.length > 0,
    username: u,
    action: u ? `https://buttondown.com/api/emails/embed-subscribe/${u}` : "",
  };
}
