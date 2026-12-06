import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { ContactStrip, PageFrame, PageIntro } from "@/components/site/content-ui";
import { SiteLayout } from "@/components/site/site-layout";
import { aboutPages, company } from "@/lib/company-content";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: `About | ${company.name}` }] }),
  component: AboutPage,
});

function AboutPage() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  return (
    <SiteLayout>
      {pathname === "/about" ? (
        <>
          <PageFrame>
            <PageIntro
              eyebrow="About DRS"
              title="Who we are: local understanding, lasting solutions."
              description={`${company.name} is a Kenyan advisory and development firm helping people and institutions respond to change with confidence.`}
            />
            <section className="grid gap-8 py-12 md:grid-cols-[0.7fr_1.3fr] md:py-16">
              <h2 className="type-display text-3xl leading-tight text-brand-navy">
                Resilience is built together.
              </h2>
              <div className="max-w-3xl space-y-4 leading-7 text-ink-soft">
                <p>
                  We bring multidisciplinary expertise and practical experience to the challenges
                  communities, businesses, and institutions face. Our work is grounded in local
                  context and shaped by the people closest to each challenge.
                </p>
                <p>
                  From research and planning through implementation and learning, we help turn
                  evidence into clear next steps and sustainable results.
                </p>
              </div>
            </section>
            <section className="grid gap-4 border-t border-line py-10 sm:grid-cols-3">
              {aboutPages.slice(1).map((page) => (
                <Link
                  key={page.to}
                  to={page.to}
                  className="flex items-center justify-between border border-line p-5 font-semibold text-brand-navy transition-colors hover:border-brand-blue/40 hover:bg-paper-soft"
                >
                  {page.label}
                  <ArrowRight aria-hidden="true" className="size-4 text-brand-blue" />
                </Link>
              ))}
            </section>
          </PageFrame>
          <ContactStrip />
        </>
      ) : (
        <Outlet />
      )}
    </SiteLayout>
  );
}
