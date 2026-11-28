import {
  ArrowRight,
  ChatCircleDots,
  CheckCircle,
  Code,
  Robot,
  Browser,
} from "@phosphor-icons/react/dist/ssr";
import { FaqList } from "@/components/FaqList";
import { Reveal } from "@/components/Reveal";
import { SiteNav } from "@/components/SiteNav";
import { TaglineReveal } from "@/components/TaglineReveal";
import { WorkCases } from "@/components/WorkCases";
import { packages, site, whatsappHref } from "@/lib/site";

const packageIcons = {
  rag: Robot,
  playwright: Browser,
  web: Code,
} as const;

export default function Home() {
  return (
    <div id="top" className="flex flex-1 flex-col">
      <SiteNav />

      <main id="main">
        <section className="mx-auto flex min-h-[100svh] max-w-5xl flex-col justify-center px-4 pb-16 pt-28 sm:px-6 sm:pt-32">
          <p className="caption-4 mb-4 text-muted">{site.displayName}</p>
          <h1 className="heading-1 hero-gradient-text max-w-[680px]">
            RAG chatbots and
            <br />
            Playwright automation
            <br />
            for busy founders
          </h1>
          <p className="body-3 mt-6 max-w-[680px] text-muted">
            I build document chatbots, browser automation, and small web apps with fixed
            packages, clear timelines, and a 50% advance before work starts.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="button-md inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-black transition duration-300 ease-out-soft hover:bg-white/90 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Message on WhatsApp
              <ArrowRight size={18} weight="bold" />
            </a>
            <a
              href="#packages"
              className="button-md inline-flex items-center rounded-lg border border-white/15 px-3 py-2 text-white transition duration-300 ease-out-soft hover:bg-surface-3 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              See packages
            </a>
          </div>
          <p className="caption-2 mt-6 flex items-center gap-2 text-muted">
            <ChatCircleDots size={16} />
            Based in {site.location}. Typical reply within a few hours on work days.
          </p>
        </section>

        <TaglineReveal />

        <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
          <Reveal>
            <h2 className="heading-4 text-white">What you get</h2>
            <p className="body-3 mt-3 max-w-2xl text-muted">
              Outcomes first. You leave with working software and ownership of the source.
            </p>
            <ul className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                {
                  title: "Answers from your docs",
                  detail: "Chatbots that cite your content instead of inventing answers.",
                },
                {
                  title: "Critical journeys automated",
                  detail:
                    "Playwright setup for auth, reusable frameworks, CI runs, and Allure reporting.",
                },
                {
                  title: "Live in days",
                  detail: "Scoped packages with delivery windows measured in days, not months.",
                },
              ].map((item) => (
                <li
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-surface p-5"
                >
                  <CheckCircle size={22} className="text-white" weight="fill" />
                  <p className="title-1 mt-4 text-white">{item.title}</p>
                  <p className="body-6 mt-2 text-muted">{item.detail}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        <section id="packages" className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
          <Reveal>
            <h2 className="heading-4 text-white">Packages</h2>
            <p className="body-3 mt-3 max-w-2xl text-muted">
              Pick a starting package. Scope stays written. Extra work is quoted before it begins.
            </p>
            <div className="mt-10 grid gap-4 lg:grid-cols-3">
              {packages.map((pkg) => {
                const Icon = packageIcons[pkg.id];
                return (
                  <article
                    key={pkg.id}
                    className="flex flex-col rounded-2xl border border-white/10 bg-surface p-5"
                  >
                    <Icon size={24} className="text-white" />
                    <h3 className="title-1 mt-4 text-white">{pkg.name}</h3>
                    <p className="body-6 mt-2 text-muted">{pkg.blurb}</p>
                    <p className="title-2 mt-6 text-white">{pkg.price}</p>
                    <p className="caption-2 text-muted">{pkg.delivery}</p>
                    <ul className="mt-4 flex flex-1 flex-col gap-2">
                      {pkg.outcomes.map((outcome) => (
                        <li key={outcome} className="body-6 flex gap-2 text-muted">
                          <CheckCircle size={16} className="mt-0.5 shrink-0 text-white" />
                          {outcome}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={whatsappHref(
                        `Hi Ashwini, I am interested in the ${pkg.name} package.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="button-sm mt-6 inline-flex items-center justify-center rounded-lg bg-white px-3 py-2 text-black transition duration-300 ease-out-soft hover:bg-white/90 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      Start this package
                    </a>
                  </article>
                );
              })}
            </div>
          </Reveal>
        </section>

        <WorkCases />

        <section id="process" className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
          <Reveal>
            <h2 className="heading-4 text-white">How it works</h2>
            <ol className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                {
                  step: "01",
                  title: "Brief on WhatsApp",
                  detail: "Share the goal, deadline, and any docs or URLs. I reply with a clear scope and price.",
                },
                {
                  step: "02",
                  title: "Pay 50% advance",
                  detail: "Work starts after advance. Indian clients can use UPI or bank transfer.",
                },
                {
                  step: "03",
                  title: "Ship and handoff",
                  detail: "You get the working build, source, and a short walkthrough. Final payment closes the project.",
                },
              ].map((item) => (
                <li
                  key={item.step}
                  className="rounded-2xl border border-white/10 bg-surface p-5"
                >
                  <p className="caption-4 font-mono text-muted">{item.step}</p>
                  <p className="title-1 mt-3 text-white">{item.title}</p>
                  <p className="body-6 mt-2 text-muted">{item.detail}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </section>

        <section id="faq" className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
          <Reveal>
            <h2 className="heading-4 text-white">FAQ</h2>
            <p className="body-3 mt-3 max-w-2xl text-muted">
              Straight answers before you message. Still unsure? Ask on WhatsApp.
            </p>
            <div className="mt-10">
              <FaqList />
            </div>
          </Reveal>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
          <Reveal>
            <div className="rounded-2xl border border-white/10 bg-surface-2 px-6 py-12 sm:px-10">
              <h2 className="heading-4 max-w-[680px] text-white">
                Ready to ship a chatbot
                <br />
                or automation this week?
              </h2>
              <p className="body-3 mt-4 max-w-xl text-muted">
                Send a short brief on WhatsApp. If it is a fit, you get a written scope and start date the same day.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button-md inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-black transition duration-300 ease-out-soft hover:bg-white/90 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Message on WhatsApp
                  <ArrowRight size={18} weight="bold" />
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="button-md inline-flex items-center rounded-lg border border-white/15 px-3 py-2 text-white transition duration-300 ease-out-soft hover:bg-surface-3 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Email {site.email}
                </a>
              </div>
              <p className="caption-2 mt-4 text-muted">
                Or{" "}
                <a
                  href={`mailto:${site.emailAlt}`}
                  className="text-white underline underline-offset-4 transition duration-300 ease-out-soft hover:text-white/80"
                >
                  {site.emailAlt}
                </a>
              </p>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-white/10 px-4 py-10 sm:px-6">
        <div className="mx-auto flex max-w-5xl flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="title-3 text-white">{site.brand}</p>
            <p className="caption-2 mt-2 text-muted">
              {site.displayName} · {site.role}
            </p>
            <p className="caption-2 mt-2 max-w-sm text-muted">
              Built with AI-assisted tooling; public claims and demos are reviewed before
              publication.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="caption-2 text-muted transition duration-300 ease-out-soft hover:text-white"
            >
              WhatsApp
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="caption-2 text-muted transition duration-300 ease-out-soft hover:text-white"
            >
              LinkedIn
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="caption-2 text-muted transition duration-300 ease-out-soft hover:text-white"
            >
              GitHub
            </a>
            <a
              href="/privacy"
              className="caption-2 text-muted transition duration-300 ease-out-soft hover:text-white"
            >
              Privacy
            </a>
            <a
              href="/terms"
              className="caption-2 text-muted transition duration-300 ease-out-soft hover:text-white"
            >
              Terms
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
