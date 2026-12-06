import { createFileRoute } from "@tanstack/react-router";

import { ContactStrip, PageFrame, PageIntro } from "@/components/site/content-ui";
import { company, values } from "@/lib/company-content";
import { valueIcons } from "@/lib/value-icons";

export const Route = createFileRoute("/about/values")({
  head: () => ({ meta: [{ title: `Our Values | ${company.name}` }] }),
  component: ValuesPage,
});

function ValuesPage() {
  return (
    <>
      <PageFrame>
        <PageIntro
          eyebrow="What guides us"
          title="Our values"
          description="The principles that shape how we work with communities, businesses, institutions, and partners."
        />
        <section className="py-12 md:py-16">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value) => {
              const Icon = valueIcons[value.name];

              return (
                <article key={value.name} className="border border-line bg-background/50 p-5">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-paper-soft text-brand-blue">
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    <h2 className="font-semibold text-brand-navy">{value.name}</h2>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-ink-soft">{value.description}</p>
                </article>
              );
            })}
          </div>
        </section>
      </PageFrame>
      <ContactStrip />
    </>
  );
}
