import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { ImageLightboxProvider, LightboxImage } from "@/components/ImageLightbox";
import { site, whatsappHref } from "@/lib/site";

const basePath = "/proof-of-work/playwright-automation";

const automationScreens = [
  {
    src: `${basePath}/automation-demo/screenshots/automation-demo-home.png`,
    alt: "Automation Demo home screen captured during the client demonstration run",
    label: "Automation Demo - Home",
  },
  {
    src: `${basePath}/automation-demo/screenshots/automation-demo-workflow.png`,
    alt: "Automation Demo workflow interaction state captured during browser automation",
    label: "Automation Demo - Workflow",
  },
  {
    src: `${basePath}/automation-demo/screenshots/automation-demo-completed-state.png`,
    alt: "Automation Demo completed state after automated test steps and assertions",
    label: "Automation Demo - Completed state",
  },
] as const;

const supportDeskScreens = [
  {
    src: `${basePath}/support-desk/screenshots/support-desk-home.png`,
    alt: "Support Desk home screen captured from the demonstration execution",
    label: "Support Desk - Home",
  },
  {
    src: `${basePath}/support-desk/screenshots/support-desk-ticket-list.png`,
    alt: "Support Desk ticket list view used in smoke and walkthrough tests",
    label: "Support Desk - Ticket list",
  },
  {
    src: `${basePath}/support-desk/screenshots/support-desk-ticket-details.png`,
    alt: "Support Desk ticket details screen validated by Playwright assertions",
    label: "Support Desk - Ticket details",
  },
  {
    src: `${basePath}/support-desk/screenshots/support-desk-completed-workflow.png`,
    alt: "Support Desk completed workflow state after automated run",
    label: "Support Desk - Completed workflow",
  },
] as const;

export const metadata: Metadata = {
  title: "Playwright E2E Automation — Two Real Applications, Verified Test Execution",
  description:
    "Proof-of-work case study: verified Playwright execution across Automation Demo and Support Desk with videos, screenshots, and report artifacts.",
  alternates: {
    canonical: "/proof-of-work/playwright-automation",
  },
  openGraph: {
    title: "Playwright E2E Automation — Two Real Applications, Verified Test Execution",
    description:
      "A practical demonstration of end-to-end browser automation, reusable test architecture, execution reporting, and visual evidence.",
    url: `${site.siteUrl}/proof-of-work/playwright-automation`,
    siteName: site.displayName,
    type: "article",
    images: [
      {
        url: `${basePath}/automation-demo/screenshots/automation-demo-workflow.png`,
        width: 1440,
        height: 900,
        alt: "Automation Demo workflow screenshot from Playwright proof-of-work execution",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Playwright E2E Automation — Verified Evidence",
    description:
      "15 verified smoke tests across two demo applications with walkthrough videos and report artifacts.",
    images: [`${basePath}/automation-demo/screenshots/automation-demo-workflow.png`],
  },
};

function ResultCard({
  title,
  passed,
  duration,
}: {
  title: string;
  passed: string;
  duration: string;
}) {
  return (
    <article className="surface-card p-5 sm:p-6">
      <p className="caption-4 text-accent">{title}</p>
      <p className="heading-5 mt-2 text-white">{passed}</p>
      <div className="mt-3 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-lg border border-white/10 bg-surface-2 px-2 py-2">
          <p className="caption-4 text-muted">Failed</p>
          <p className="title-2 text-white">0</p>
        </div>
        <div className="rounded-lg border border-white/10 bg-surface-2 px-2 py-2">
          <p className="caption-4 text-muted">Skipped</p>
          <p className="title-2 text-white">0</p>
        </div>
        <div className="rounded-lg border border-white/10 bg-surface-2 px-2 py-2">
          <p className="caption-4 text-muted">Duration</p>
          <p className="title-2 text-white">{duration}</p>
        </div>
      </div>
    </article>
  );
}

export default function PlaywrightProofOfWorkPage() {
  return (
    <ImageLightboxProvider>
      <div className="band band-hero min-h-screen">
        <main className="band-inner py-10 sm:py-14">
          <Link
            href="/#work"
            className="button-sm inline-flex items-center gap-2 rounded-xl border border-white/15 bg-surface px-3.5 py-2 text-white transition duration-300 ease-out-soft hover:bg-surface-2"
          >
            <ArrowLeft size={16} weight="bold" />
            Back to portfolio
          </Link>

          <header className="mt-8 max-w-4xl">
            <p className="caption-4 text-accent">Proof of Work</p>
            <h1 className="heading-3 mt-3 text-white">
              Playwright E2E Automation — Two Real Applications, Verified Test Execution
            </h1>
            <p className="body-3 mt-4 text-muted">
              A practical demonstration of end-to-end browser automation, reusable test
              architecture, execution reporting and visual evidence.
            </p>
          </header>

          <section className="mt-10">
            <h2 className="heading-5 text-white">Project overview</h2>
            <p className="body-6 mt-3 max-w-4xl text-muted">
              I built and executed a Playwright demonstration across two separate applications:
              Automation Demo and Support Desk. Both applications were started locally, verified as
              HTTP-ready, tested through real browser interactions and cleanly stopped after
              execution.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="heading-5 text-white">Verified execution results</h2>
            <p className="body-6 mt-3 max-w-4xl text-muted">
              These figures are from the evidence run documented in this release and should be read
              as verified run results for this demonstration, not as a long-term uptime guarantee.
            </p>
            <div className="mt-5 grid gap-3 lg:grid-cols-3">
              <ResultCard title="Automation Demo smoke" passed="8 passed" duration="17.0s" />
              <ResultCard title="Support Desk smoke" passed="7 passed" duration="13.5s" />
              <article className="surface-card p-5 sm:p-6">
                <p className="caption-4 text-accent">Combined smoke suites</p>
                <p className="heading-5 mt-2 text-white">15 passed</p>
                <ul className="mt-3 space-y-1.5 text-muted">
                  <li className="body-6">0 failures</li>
                  <li className="body-6">0 skipped</li>
                  <li className="body-6">0 flaky</li>
                </ul>
              </article>
            </div>
            <div className="mt-4 rounded-xl border border-white/10 bg-surface px-4 py-4">
              <p className="body-6 text-white">Separate walkthrough capture tests</p>
              <p className="caption-2 mt-2 text-muted">
                Automation Demo: 1 passed · Support Desk: 1 passed
              </p>
            </div>
          </section>

          <section className="mt-10">
            <h2 className="heading-5 text-white">What this demonstrates</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {[
                "End-to-end browser automation",
                "Real application workflows",
                "Test assertions and validation",
                "Reusable Playwright configuration",
                "Browser video recording",
                "Screenshot evidence",
                "HTML test reporting",
                "Allure reporting",
                "Failure trace collection",
                "Separate application test execution",
              ].map((item) => (
                <li
                  key={item}
                  className="caption-2 rounded-lg border border-white/10 bg-surface px-3 py-2 text-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-12">
            <h2 className="heading-5 text-white">Video walkthroughs</h2>
            <div className="mt-5 grid gap-5 xl:grid-cols-2">
              <article className="surface-card p-4">
                <h3 className="title-2 text-white">Automation Demo Full Walkthrough</h3>
                <p className="body-6 mt-2 text-muted">
                  End-to-end execution across the Automation Demo flow with assertions.
                </p>
                <video
                  controls
                  preload="metadata"
                  className="mt-4 aspect-video w-full rounded-xl border border-white/10 bg-black"
                  poster={`${basePath}/automation-demo/screenshots/automation-demo-home.png`}
                >
                  <source
                    src={`${basePath}/automation-demo/videos/automation-demo-full-walkthrough.webm`}
                    type="video/webm"
                  />
                  Your browser does not support embedded video.{" "}
                  <a
                    href={`${basePath}/automation-demo/videos/automation-demo-full-walkthrough.webm`}
                    className="underline"
                  >
                    Open the video directly
                  </a>
                  .
                </video>
              </article>

              <article className="surface-card p-4">
                <h3 className="title-2 text-white">Support Desk Full Walkthrough</h3>
                <p className="body-6 mt-2 text-muted">
                  Browser-driven support workflow coverage with assertion-backed completion.
                </p>
                <video
                  controls
                  preload="metadata"
                  className="mt-4 aspect-video w-full rounded-xl border border-white/10 bg-black"
                  poster={`${basePath}/support-desk/screenshots/support-desk-home.png`}
                >
                  <source
                    src={`${basePath}/support-desk/videos/support-desk-full-walkthrough.webm`}
                    type="video/webm"
                  />
                  Your browser does not support embedded video.{" "}
                  <a
                    href={`${basePath}/support-desk/videos/support-desk-full-walkthrough.webm`}
                    className="underline"
                  >
                    Open the video directly
                  </a>
                  .
                </video>
              </article>
            </div>
          </section>

          <section className="mt-12">
            <h2 className="heading-5 text-white">Screenshot gallery</h2>
            <div className="mt-6 grid gap-6">
              <div>
                <p className="title-2 text-white">Automation Demo</p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {automationScreens.map((item) => (
                    <figure
                      key={item.src}
                      className="overflow-hidden rounded-xl border border-white/10 bg-surface-2"
                    >
                      <div className="relative aspect-video">
                        <LightboxImage
                          src={item.src}
                          alt={item.alt}
                          fill
                          className="object-cover object-top transition duration-500 ease-out-soft hover:scale-[1.03]"
                          sizes="(max-width: 1280px) 50vw, 30vw"
                        />
                      </div>
                      <figcaption className="caption-4 px-3 py-2 text-muted">{item.label}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>

              <div>
                <p className="title-2 text-white">Support Desk</p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  {supportDeskScreens.map((item) => (
                    <figure
                      key={item.src}
                      className="overflow-hidden rounded-xl border border-white/10 bg-surface-2"
                    >
                      <div className="relative aspect-video">
                        <LightboxImage
                          src={item.src}
                          alt={item.alt}
                          fill
                          className="object-cover object-top transition duration-500 ease-out-soft hover:scale-[1.03]"
                          sizes="(max-width: 1280px) 50vw, 25vw"
                        />
                      </div>
                      <figcaption className="caption-4 px-3 py-2 text-muted">{item.label}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="mt-12">
            <h2 className="heading-5 text-white">Reporting artifacts</h2>
            <p className="body-6 mt-3 max-w-4xl text-muted">
              Reports are copied with their full static directory structures so they can be opened
              directly from this portfolio deployment.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                {
                  label: "Automation Demo Playwright HTML Report",
                  href: `${basePath}/reports/playwright-html-report/automation-demo/index.html`,
                },
                {
                  label: "Support Desk Playwright HTML Report",
                  href: `${basePath}/reports/playwright-html-report/support-desk/index.html`,
                },
                {
                  label: "Automation Demo Allure Report",
                  href: `${basePath}/reports/allure-report/automation-demo/index.html`,
                },
                {
                  label: "Support Desk Allure Report",
                  href: `${basePath}/reports/allure-report/support-desk/index.html`,
                },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="surface-card inline-flex items-center justify-between gap-3 p-4 transition duration-300 ease-out-soft hover:border-white/20 hover:bg-surface-2"
                >
                  <span className="body-6 text-white">{item.label}</span>
                  <ArrowRight size={16} className="shrink-0 text-accent" />
                </a>
              ))}
            </div>
            <a
              href={`${basePath}/reports/execution-summary.md`}
              className="caption-2 mt-4 inline-flex items-center gap-2 text-white underline underline-offset-4 hover:text-accent"
            >
              Open execution summary
            </a>
          </section>

          <section className="mt-12">
            <h2 className="heading-5 text-white">Technical architecture</h2>
            <div className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-surface">
              <div className="grid gap-0 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  "Application Startup",
                  "HTTP Readiness",
                  "Playwright Browser Execution",
                  "Assertions",
                  "Screenshots and Videos",
                  "HTML and Allure Reports",
                  "Evidence Collection",
                ].map((step, index) => (
                  <div
                    key={step}
                    className="relative border-b border-r border-white/10 bg-surface-2 px-4 py-4 last:border-b-0 sm:last:border-r-0"
                  >
                    <p className="caption-4 text-accent">Step {index + 1}</p>
                    <p className="body-6 mt-1 text-white">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="mt-12">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-surface px-5 py-6 sm:px-7 sm:py-8">
              <p className="caption-4 text-accent">Service</p>
              <h2 className="heading-5 mt-2 text-white">Playwright Automation Setup Pilot</h2>
              <p className="body-6 mt-3 max-w-4xl text-muted">
                Starting estimate: <span className="text-white">₹15,000–₹25,000</span>, subject to
                application complexity and agreed scope.
              </p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {[
                  "Automation of 5–10 critical user journeys",
                  "Playwright framework setup",
                  "Reusable test architecture",
                  "CI integration where suitable",
                  "Screenshots and video evidence",
                  "HTML test reports",
                  "Handover and setup guidance",
                ].map((item) => (
                  <li key={item} className="body-6 flex items-start gap-2 text-muted">
                    <CheckCircle size={18} className="mt-0.5 shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <p className="body-3 max-w-2xl text-white">
                  Need reliable browser test automation for your application?
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={whatsappHref(
                    "Hi Ashwini, I reviewed your Playwright proof-of-work case study. I want to discuss a Playwright Automation Pilot.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta="pow-playwright-whatsapp"
                  className="btn-primary"
                >
                  Discuss a Playwright Automation Pilot
                </a>
                <Link href="/#contact" data-cta="pow-playwright-contact" className="btn-secondary">
                  Contact options
                </Link>
              </div>
            </div>
          </section>
        </main>
      </div>
    </ImageLightboxProvider>
  );
}
