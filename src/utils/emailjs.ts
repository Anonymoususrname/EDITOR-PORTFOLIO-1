import emailjs from '@emailjs/browser';

/**
 * Send contact form emails via EmailJS.
 *
 * ─── SETUP INSTRUCTIONS (FREE, no backend needed) ───
 *
 * 1. Go to https://www.emailjs.com/  →  Sign up (free)
 * 2. Create an Email Service (Gmail, Outlook, etc.)
 * 3. Create an Email Template with these variables:
 *      {{name}} {{email}} {{subject}} {{message}}
 * 4. Go to Account → API Keys → copy Service ID, Template ID, Public Key
 * 5. Replace the values below with YOUR keys
 *
 */

// ✦✦✦ REPLACE THESE WITH YOUR EMAILJS KEYS ✦✦✦
const SERVICE_ID = 'YOUR_EMAILJS_SERVICE_ID';
const TEMPLATE_ID = 'YOUR_EMAILJS_TEMPLATE_ID';
const PUBLIC_KEY = 'YOUR_EMAILJS_PUBLIC_KEY';

export async function sendContactEmail(
  name: string,
  email: string,
  subject: string,
  message: string
): Promise<boolean> {
  try {
    // In demo mode, simulate success so the site works without setup
    if (SERVICE_ID === 'YOUR_EMAILJS_SERVICE_ID') {
      console.log('[Demo Mode] Email would be sent:', { name, email, subject, message });
      // Simulate network delay
      await new Promise((r) => setTimeout(r, 1000));
      return true;
    }

    const result = await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      { name, email, subject, message },
      PUBLIC_KEY
    );

    return result.status === 200;
  } catch (error) {
    console.error('EmailJS error:', error);
    return false;
  }
}
