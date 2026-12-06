import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { PolicyTabs } from "@/components/policies/PolicyTabs";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqs } from "@/data/policies";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Policies & FAQ",
  description:
    "Check-in from 12:00 PM, check-out by 11:00 AM, ID requirements, payment options and answers to common questions about staying at Vasudha Stay Inn.",
};

export default function PoliciesPage() {
  return (
    <>
      <PageHero
        eyebrow="Before your visit"
        title={
          <>
            Policies &amp; <em className="text-gold-sheen font-normal">FAQ</em>
          </>
        }
        text="The helpful details, for a smooth and comfortable stay."
        image="/images/bathroom-vanity.webp"
        imageAlt="Stone bathroom vanity with an illuminated mirror"
      />

      <section aria-labelledby="pol-h" className="bg-beige-100 py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              id="pol-h"
              eyebrow="A little planning"
              title="A more effortless stay."
            />
          </Reveal>
          <div className="mt-12">
            <PolicyTabs />
          </div>
        </div>
      </section>

      <section aria-labelledby="faq-h" className="bg-beige-50 py-24 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.6fr]">
          <Reveal>
            <SectionHeading
              id="faq-h"
              eyebrow="Frequently asked"
              title="A little clarity before you travel."
              text="Quick answers about arrival times, payments, identification and group stays."
            />
            <div className="mt-10 rounded-[1.6rem] bg-plum-900 p-8 text-beige-100">
              <p className="font-display text-2xl text-beige-50">Still have a question?</p>
              <p className="mt-2 text-beige-200/75">Our front desk is available 24 hours a day, seven days a week.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={site.phone.href} className="inline-flex items-center gap-2 rounded-full bg-gold-300 px-5 py-3 text-sm text-plum-950 transition-colors hover:bg-gold-200">
                  <Icon name="phone" size={16} /> {site.phone.display}
                </a>
                <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-beige-50/30 px-5 py-3 text-sm text-beige-50 transition-colors hover:border-gold-300 hover:text-gold-200">
                  <Icon name="chat" size={16} /> WhatsApp
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="divide-y divide-beige-200 border-y border-beige-200">
              {faqs.map((f, i) => (
                <details key={f.q} className="group py-2" open={i === 0}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-lg py-5 font-display text-2xl text-plum-900 transition-colors hover:text-plum-600 [&::-webkit-details-marker]:hidden">
                    <span>{f.q}</span>
                    <span
                      aria-hidden="true"
                      className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold-400/60 text-gold-700 transition-all duration-500 group-open:rotate-45 group-open:bg-gold-300 group-open:text-plum-950"
                    >
                      <span className="absolute h-px w-3.5 bg-current" />
                      <span className="absolute h-3.5 w-px bg-current" />
                    </span>
                  </summary>
                  <p className="max-w-2xl pb-6 leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
            <p className="mt-8 text-sm text-muted">
              Please confirm current policies and booking terms directly with the hotel before
              making a reservation.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
