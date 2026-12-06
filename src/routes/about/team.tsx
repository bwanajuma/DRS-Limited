import { createFileRoute } from "@tanstack/react-router";

import { ContactStrip, Eyebrow, PageFrame, PageIntro } from "@/components/site/content-ui";
import { TeamProfileGrid } from "@/components/site/team-profiles";
import { company, team } from "@/lib/company-content";

export const Route = createFileRoute("/about/team")({
  head: () => ({ meta: [{ title: `Our Team | ${company.name}` }] }),
  component: TeamPage,
});

function TeamPage() {
  const leadership = team.filter(
    (member) => member.role === "Chief Executive Officer" || member.role.startsWith("Director,"),
  );
  const consultants = team.filter(
    (member) => member.role !== "Chief Executive Officer" && !member.role.startsWith("Director,"),
  );

  return (
    <>
      <PageFrame>
        <PageIntro
          eyebrow="Our people"
          title="Experience across disciplines. Commitment to shared progress."
          description="Our specialists bring complementary skills in development, climate, research, finance, policy, and delivery."
        />
        <section className="mt-12" aria-labelledby="leadership-heading">
          <div className="mb-6">
            <Eyebrow>Leadership</Eyebrow>
            <h2
              id="leadership-heading"
              className="type-display mt-3 text-3xl text-brand-navy sm:text-4xl"
            >
              Guiding our work
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-ink-soft">
              Meet the CEO and directors leading DRS’s strategy, programmes, and partnerships.
            </p>
          </div>
          <TeamProfileGrid members={leadership} featured />
        </section>
        <section className="mt-16 border-t border-line pt-10" aria-labelledby="consultants-heading">
          <div className="mb-6">
            <Eyebrow>Our specialists</Eyebrow>
            <h2
              id="consultants-heading"
              className="type-display mt-3 text-3xl text-brand-navy sm:text-4xl"
            >
              Consultant team
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-ink-soft">
              Experienced practitioners bringing specialist knowledge to each engagement.
            </p>
          </div>
          <TeamProfileGrid members={consultants} />
        </section>
      </PageFrame>
      <ContactStrip />
    </>
  );
}
