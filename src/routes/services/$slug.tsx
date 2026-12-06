import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { ContactStrip, PageFrame, PageIntro } from "@/components/site/content-ui";
import { SiteLayout } from "@/components/site/site-layout";
import { company, services } from "@/lib/company-content";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = services.find((item) => item.slug === params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => ({
    meta: [{ title: `${loaderData.service.name} | ${company.name}` }],
  }),
  component: ServicePage,
});

function ServicePage() {
  const { service } = Route.useLoaderData();
  const relatedServices = services.filter((item) => item.slug !== service.slug);

  return (
    <SiteLayout>
      <PageFrame>
        <PageIntro
          eyebrow={`Service ${service.number}`}
          title={service.name}
          description={service.description}
        />
        <section className="grid gap-8 py-12 md:grid-cols-[0.7fr_1.3fr] md:py-16">
          <h2 className="type-display text-3xl leading-tight text-brand-navy">
            Informed support, tailored to your priorities.
          </h2>
          <div>
            <p className="max-w-3xl leading-7 text-ink-soft">{service.description}</p>
            <p className="mt-4 max-w-3xl leading-7 text-ink-soft">{service.detail}</p>
            <h2 className="mt-8 text-lg font-semibold text-brand-navy">
              What this service can include
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {service.capabilities.map((capability) => (
                <li
                  key={capability}
                  className="flex items-start gap-3 border border-line bg-background/50 p-4 text-sm leading-6 text-ink-soft"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-orange"
                  />
                  <span>{capability}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="border-y border-line py-10 md:py-12">
          <h2 className="type-display text-2xl text-brand-navy">
            A practical, collaborative process
          </h2>
          <p className="mt-3 max-w-3xl leading-7 text-ink-soft">
            We begin by understanding your context and the outcomes you are working toward. From
            there, we shape the right mix of research, advice, planning, and delivery support, then
            review progress and learning with you. The scope is tailored to each engagement.
          </p>
        </section>
        <section className="border-t border-line py-10 md:py-14">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">
                More from DRS
              </p>
              <h2 className="type-display mt-3 text-3xl text-brand-navy">Explore our services</h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-blue"
            >
              Discuss your needs <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <ul className="mt-6 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedServices.map((item) => (
              <li key={item.slug} className="border-t border-line">
                <Link
                  to="/services/$slug"
                  params={{ slug: item.slug }}
                  className="flex items-center justify-between gap-4 py-4 text-sm font-medium text-brand-navy hover:text-brand-blue"
                >
                  <span>{item.name}</span>
                  <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </PageFrame>
      <ContactStrip
        heading={`Let’s talk about ${service.name.toLowerCase()}.`}
        text="Share the challenge you’re working on and we’ll explore practical next steps together."
      />
    </SiteLayout>
  );
}
