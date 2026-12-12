// EmailJS helper. Credentials come from environment variables – never hard-code them.
const cfg = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};

export const isEmailConfigured = () => Boolean(cfg.serviceId && cfg.templateId && cfg.publicKey);

export async function sendInquiry(params) {
  if (!isEmailConfigured()) {
    const err = new Error('EMAIL_NOT_CONFIGURED');
    err.code = 'EMAIL_NOT_CONFIGURED';
    throw err;
  }
  const emailjs = (await import('@emailjs/browser')).default;
  return emailjs.send(cfg.serviceId, cfg.templateId, params, { publicKey: cfg.publicKey });
}
