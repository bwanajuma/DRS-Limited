import { createFileRoute } from "@tanstack/react-router";

import { ContactStrip, PageFrame, PageIntro } from "@/components/site/content-ui";
import { SiteLayout } from "@/components/site/site-layout";
import { company } from "@/lib/company-content";

const sampleTestimonials = [
  {
    quote:
      "The team listened to our community and understood the realities of life in northern Kenya. The practical next steps reflected the priorities we raised.",
    attribution: "John Maina · Community Development Representative",
  },
  {
    quote:
      "The research brought together perspectives from local residents and county stakeholders. The findings were clear and useful for planning.",
    attribution: "David Ole Nchooka · County Government Stakeholder",
  },
  {
    quote:
      "The team helped us look at the whole livestock value chain, from pastoral producers to local markets, and identify practical opportunities for support.",
    attribution: "Kevin Kipruto · Livestock Value Chain Specialist",
  },
  {
    quote:
      "Their recommendations considered the realities of dryland livelihoods, including climate pressures and access to services.",
    attribution: "Amina Hassan · Climate Resilience Practitioner",
  },
  {
    quote:
      "Communication was clear throughout, and community voices remained part of the conversation as the work moved from planning to delivery.",
    attribution: "Wycliffe Omondi · Community Engagement Coordinator",
  },
] as const;

export const Route = createFileRoute("/testimonials")({
  head: () => ({ meta: [{ title: `Testimonials | ${company.name}` }] }),
  component: TestimonialsPage,
});

function TestimonialsPage() {
  return (
    <SiteLayout>
      <PageFrame>
        <PageIntro
          eyebrow="Testimonials"
          title="Partnership is at the heart of lasting work."
          description="We value the trust of the communities, organisations, and institutions we work alongside."
        />
        <section aria-label="Fictional sample testimonials" className="mt-10">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {sampleTestimonials.map((testimonial) => (
              <article
                key={testimonial.attribution}
                className="flex flex-col border border-line bg-background p-6"
              >
                <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-brand-blue">
                  Fictional sample
                </p>
                <blockquote className="flex-1 text-base leading-7 text-brand-navy">
                  “{testimonial.quote}”
                </blockquote>
                <p className="mt-6 border-t border-line pt-4 text-xs text-ink-soft">
                  {testimonial.attribution}
                </p>
              </article>
            ))}
          </div>
        </section>
      </PageFrame>
      <ContactStrip />
    </SiteLayout>
  );
}
