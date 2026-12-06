import { site } from "@/data/site";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

/** "A little help choosing?" band with call / WhatsApp / email. */
export function HelpChoosing() {
  return (
    <section aria-labelledby="help-h" className="bg-beige-50 px-5 pb-24 sm:px-8 sm:pb-32">
      <Reveal className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-linear-to-br from-rose-100 via-beige-100 to-gold-200/60 p-10 text-center sm:p-16">
        <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full border border-gold-400/40" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -left-16 h-52 w-52 rounded-full border border-rose-300/60" />
        <p className="eyebrow text-rose-500">At your service, 24/7</p>
        <h2 id="help-h" className="display mt-4 text-4xl text-plum-900 sm:text-5xl">
          A little help choosing?
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-lg text-muted">
          Tell us about your stay and we&rsquo;ll help you find your perfect room.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a
            href={site.phone.href}
            className="inline-flex items-center gap-2 rounded-full bg-plum-900 px-6 py-3.5 text-sm text-beige-50 transition-colors hover:bg-plum-700"
          >
            <Icon name="phone" size={17} /> Call {site.phone.display}
          </a>
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-plum-900/25 px-6 py-3.5 text-sm text-plum-900 transition-all hover:border-gold-500 hover:bg-gold-300"
          >
            <Icon name="chat" size={17} /> WhatsApp
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-plum-900/25 px-6 py-3.5 text-sm text-plum-900 transition-all hover:border-gold-500 hover:bg-gold-300"
          >
            <Icon name="mail" size={17} /> Email us
          </a>
        </div>
      </Reveal>
    </section>
  );
}
