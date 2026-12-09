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
  source?: string;
}) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  const hasKnownAmount =
    typeof options?.amount === 'number' && Number.isFinite(options.amount) && options.amount > 0;

  const params: Record<string, unknown> = {
    transaction_id: options?.transactionId || `p201-${Date.now()}`,
    source: options?.source || 'thank_you_page',
  };

  if (hasKnownAmount) {
    params.currency = 'USD';
    params.value = options!.amount;
  }

  window.gtag('event', 'donation_completed', params);
}

export function trackAdsConversion(options: {
  sendTo: string;
  amount?: number;
  transactionId?: string;
}) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  const adsSendTo = options.sendTo.trim();
  if (!adsSendTo) return;

  const hasKnownAmount =
    typeof options.amount === 'number' && Number.isFinite(options.amount) && options.amount > 0;

  const params: Record<string, unknown> = {
    send_to: adsSendTo,
    transaction_id: options.transactionId || `p201-${Date.now()}`,
  };

  if (hasKnownAmount) {
    params.currency = 'USD';
    params.value = options.amount;
  }

  window.gtag('event', 'conversion', params);
}
