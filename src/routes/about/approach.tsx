import { createFileRoute } from "@tanstack/react-router";
import { BarChart3, BookOpen, DraftingCompass, Search, Settings2 } from "lucide-react";

import { ContactStrip, PageFrame, PageIntro } from "@/components/site/content-ui";
import { company, deliveryStages } from "@/lib/company-content";

const deliveryIcons = [Search, BookOpen, DraftingCompass, Settings2, BarChart3] as const;

export const Route = createFileRoute("/about/approach")({
  head: () => ({ meta: [{ title: `How We Work | ${company.name}` }] }),
  component: ApproachPage,
});

function ApproachPage() {
  return (
    <>
      <PageFrame>
        <PageIntro
          eyebrow="Our approach"
          title="How we work"
          description="We bring people, evidence, and implementation together at every stage of a project."
        />
        <section className="py-12 md:py-16">
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {deliveryStages.map((stage, index) => {
              const Icon = deliveryIcons[index];

              return (
                <li key={stage.name} className="border border-line bg-background/50 p-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-brand-orange">0{index + 1}</span>
                    <span className="grid size-9 place-items-center rounded-full bg-paper-soft text-brand-blue">
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                  </div>
                  <h2 className="mt-4 font-semibold text-brand-navy">{stage.name}</h2>
                  <p className="mt-2 text-sm leading-6 text-ink-soft">{stage.description}</p>
                </li>
              );
            })}
          </ol>
        </section>
      </PageFrame>
      <ContactStrip />
    </>
  );
}
