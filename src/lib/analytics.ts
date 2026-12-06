export const GA_MEASUREMENT_ID = 'G-V1JWBWEW5C';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackPageView(pagePath: string, pageTitle?: string) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag('config', GA_MEASUREMENT_ID, {
    page_path: pagePath,
    page_title: pageTitle || document.title,
  });
}

export function trackDonationConversion(options?: {
  amount?: number;
  transactionId?: string;
  adsConversionSendTo?: string;
  source?: string;
}) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  const value =
    typeof options?.amount === 'number' && Number.isFinite(options.amount) && options.amount > 0
      ? options.amount
      : 50;

  window.gtag('event', 'donation_completed', {
    currency: 'USD',
    value,
    transaction_id: options?.transactionId || `p201-${Date.now()}`,
    source: options?.source || 'thank_you_page',
  });

  const adsSendTo = (options?.adsConversionSendTo || '').trim();
  if (adsSendTo) {
    window.gtag('event', 'conversion', {
      send_to: adsSendTo,
      value,
      currency: 'USD',
      transaction_id: options?.transactionId || `p201-${Date.now()}`,
    });
  }
}
