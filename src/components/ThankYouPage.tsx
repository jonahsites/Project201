import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Heart,
  ArrowRight,
  Check,
  ShieldCheck,
  Share2,
} from 'lucide-react';
import { EditableImage, EditableText } from './cms/Editable';
import { useSiteContent } from '../context/SiteContentContext';
import { trackAdsConversion, trackDonationConversion } from '../lib/analytics';

interface ThankYouPageProps {
  onNavigate: (page: string) => void;
  embeddedInConsole?: boolean;
}

export default function ThankYouPage({
  onNavigate,
  embeddedInConsole = false,
}: ThankYouPageProps) {
  const { activeSettings } = useSiteContent();
  const [copiedUrl, setCopiedUrl] = useState(false);
  const gaTrackedRef = useRef(false);
  const adsTrackedRef = useRef(false);
  const transactionIdRef = useRef(`p201-${Date.now()}`);

  const searchParams =
    typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const rawAmount = searchParams?.get('amount') || searchParams?.get('value') || '';
  const donorName = searchParams?.get('name') || '';
  const parsedAmount = rawAmount ? Number(rawAmount.replace(/[^0-9.]/g, '')) : undefined;
  const adsSendTo = activeSettings.textOverrides['analytics.adsConversionSendTo'] || '';

  useEffect(() => {
    if (embeddedInConsole || gaTrackedRef.current) return;
    gaTrackedRef.current = true;
    trackDonationConversion({
      amount: parsedAmount,
      transactionId: transactionIdRef.current,
      source: 'thank_you_page',
    });
  }, [embeddedInConsole, parsedAmount]);

  useEffect(() => {
    if (embeddedInConsole || adsTrackedRef.current || !adsSendTo.trim()) return;
    adsTrackedRef.current = true;
    trackAdsConversion({
      sendTo: adsSendTo,
      amount: parsedAmount,
      transactionId: transactionIdRef.current,
    });
  }, [embeddedInConsole, parsedAmount, adsSendTo]);

  const handleCopyShareLink = () => {
    const url =
      typeof window !== 'undefined' ? `${window.location.origin}/donate` : 'https://project201.org/donate';
    navigator.clipboard?.writeText(url);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2500);
  };

  return (
    <div className="pt-24 min-h-screen bg-slate-50">
      {/* Confirmation Hero */}
      <section className="bg-brand-blue text-white py-20 border-b border-white/10">
        <div className="container mx-auto px-4 max-w-4xl text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center mx-auto text-emerald-300">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <div className="space-y-3">
            <EditableText
              id="thankyou.hero.eyebrow"
              as="span"
              label="Thank You Eyebrow"
              defaultText="Donation Confirmed · Project 201"
              className="text-brand-light-blue font-semibold uppercase tracking-[0.22em] text-xs block font-display"
            />
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-white uppercase tracking-tight leading-tight text-balance">
              <EditableText
                id="thankyou.hero.title"
                label="Thank You Headline"
                defaultText={
                  donorName
                    ? `Thank You, ${donorName}!`
                    : 'Thank You for Investing in NJ Youth'
                }
              />
            </h1>
            <EditableText
              id="thankyou.hero.subtitle"
              as="p"
              multiline
              label="Thank You Subtitle"
              defaultText="Your generosity directly fuels structured youth mentorship, athletic conditioning, boxing discipline, and safe community transportation across New Jersey."
              className="max-w-2xl mx-auto text-slate-200 text-sm sm:text-base font-light leading-relaxed"
            />
          </div>

          {parsedAmount && Number.isFinite(parsedAmount) && parsedAmount > 0 && (
            <div className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-white/10 border border-white/15 text-sm font-medium text-white tabular-nums">
              <Heart className="w-4 h-4 text-brand-light-blue" />
              <span>Contribution recorded: ${parsedAmount.toLocaleString()}</span>
            </div>
          )}

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('programs')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-light-blue hover:bg-white text-brand-blue font-display font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Explore Our Programs</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/25 text-white hover:bg-white/10 font-display font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Return to Home</span>
            </button>
          </div>
        </div>
      </section>

      {/* Impact Breakdown & Photo Split */}
      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 relative rounded-3xl overflow-hidden border border-slate-200 bg-slate-900 min-h-[280px] shadow-sm">
              <EditableImage
                id="thankyou.impact.image"
                defaultSrc="https://lh3.googleusercontent.com/d/17g5VEHcANuRmly8jBswRPBmp6lrgupXq"
                alt="Project 201 youth athletes and mentors"
                label="Thank You Impact Image"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 bg-white rounded-3xl border border-slate-200 p-8 flex flex-col justify-between space-y-6 shadow-sm">
              <div className="space-y-4">
                <EditableText
                  id="thankyou.details.eyebrow"
                  as="span"
                  label="Impact Details Eyebrow"
                  defaultText="Where Your Gift Goes"
                  className="text-brand-blue font-bold uppercase tracking-[0.2em] text-[11px] block font-display"
                />
                <EditableText
                  id="thankyou.details.title"
                  as="h2"
                  label="Impact Details Heading"
                  defaultText="100% Direct Community Allocation"
                  className="font-display text-2xl font-bold text-slate-900 uppercase tracking-tight"
                />
                <EditableText
                  id="thankyou.details.body"
                  as="p"
                  multiline
                  label="Impact Details Body"
                  defaultText="An official receipt has been sent to the email address used during checkout. Every contribution funds weekly 1-on-1 mentorship sessions, USA Boxing training equipment, nutritious team meals, and safe student transportation."
                  className="text-slate-600 text-sm leading-relaxed"
                />
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-4">
                <div className="flex items-start gap-3 text-xs text-slate-600">
                  <ShieldCheck className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                  <EditableText
                    id="thankyou.tax.note"
                    label="Tax & Receipt Note"
                    defaultText="Need a copy of your receipt or corporate sponsorship documentation? Email info@project201.org."
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopyShareLink}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap"
                  >
                    {copiedUrl ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Donate Link Copied</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="w-3.5 h-3.5" />
                        <span>Share Donation Link</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold cursor-pointer whitespace-nowrap"
                  >
                    <span>Contact Our Team</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
