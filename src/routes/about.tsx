import { createFileRoute } from "@tanstack/react-router";
import { BarChart3, BookOpen, DraftingCompass, Search, Settings2 } from "lucide-react";

import { ContactStrip, PageFrame, PageIntro } from "@/components/site/content-ui";
import { SiteLayout } from "@/components/site/site-layout";
import { company, deliveryStages, values } from "@/lib/company-content";
import { valueIcons } from "@/lib/value-icons";

const deliveryIcons = [Search, BookOpen, DraftingCompass, Settings2, BarChart3] as const;

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: `About | ${company.name}` }] }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteLayout>
      <PageFrame>
        <PageIntro
          eyebrow="About DRS"
          title="Local understanding. Lasting solutions."
          description={`${company.name} is a Kenyan advisory and development firm helping people and institutions respond to change with confidence.`}
        />
        <section className="grid gap-8 py-12 md:grid-cols-[0.7fr_1.3fr] md:py-16">
          <h2 className="type-display text-3xl leading-tight text-brand-navy">
            Resilience is built together.
          </h2>
          <div className="max-w-3xl space-y-4 leading-7 text-ink-soft">
            <p>
              We bring multidisciplinary expertise and practical experience to the challenges
              communities, businesses, and institutions face. Our work is grounded in local context
              and shaped by the people closest to each challenge.
            </p>
            <p>
              From research and planning through implementation and learning, we help turn evidence
              into clear next steps and sustainable results.
            </p>
          </div>
        </section>
        <section className="border-y border-line py-10 md:py-14">
          <h2 className="type-display text-3xl text-brand-navy">What guides us</h2>
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value) => {
              const Icon = valueIcons[value.name];

              return (
                <article key={value.name} className="border border-line bg-background/50 p-4">
                  <div className="flex items-center gap-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-paper-soft text-brand-blue">
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    <h3 className="font-semibold text-brand-navy">{value.name}</h3>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-ink-soft">{value.description}</p>
                </article>
              );
            })}
          </div>
        </section>
        <section className="py-12 md:py-16">
          <h2 className="type-display text-3xl text-brand-navy">How we deliver</h2>
          <ol className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {deliveryStages.map((stage, index) => {
              const Icon = deliveryIcons[index];

              return (
                <li key={stage.name} className="border border-line bg-background/50 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-brand-orange">0{index + 1}</span>
                    <span className="grid size-9 place-items-center rounded-full bg-paper-soft text-brand-blue">
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                  </div>
                  <h3 className="mt-3 font-semibold text-brand-navy">{stage.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-ink-soft">{stage.description}</p>
                </li>
              );
            })}
          </ol>
        </section>
      </PageFrame>
      <ContactStrip />
    </SiteLayout>
  );
}
