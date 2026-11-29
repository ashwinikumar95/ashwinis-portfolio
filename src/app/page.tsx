import {
  ArrowRight,
  ChatCircleDots,
  CheckCircle,
  Code,
  Robot,
  Browser,
  DownloadSimple,
} from "@phosphor-icons/react/dist/ssr";
import { FaqList } from "@/components/FaqList";
import { ImageLightboxProvider, LightboxImage } from "@/components/ImageLightbox";
import { Reveal } from "@/components/Reveal";
import { SiteNav } from "@/components/SiteNav";
import { TaglineReveal } from "@/components/TaglineReveal";
import { WorkCases } from "@/components/WorkCases";
import {
  experience,
  impactStats,
  packages,
  processSteps,
  projects,
  site,
  skillGroups,
  whatsappHref,
} from "@/lib/site";

const packageIcons = {
  rag: Robot,
  playwright: Browser,
  web: Code,
} as const;

const featuredProject = projects[0];
const featuredImage = featuredProject.images?.[0];
const playwrightProofThumb =
  "/proof-of-work/playwright-automation/automation-demo/screenshots/automation-demo-workflow.png";

export default function Home() {
  return (
    <ImageLightboxProvider>
      <div id="top" className="relative z-0 flex flex-1 flex-col">
      <SiteNav />

      <main id="main">
        <section className="band band-hero">
          <div className="band-inner pt-24 pb-14 sm:pt-28 sm:pb-16">
            <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14 xl:gap-16">
              <div className="lg:col-span-6 xl:col-span-7">
                <p className="caption-4 hero-rise mb-3 text-muted">{site.displayName}</p>
                <p className="caption-4 hero-rise hero-rise-delay-1 mb-4 text-accent">
                  {site.role} · {site.tagline}
                </p>
                <h1 className="heading-1 hero-gradient-text hero-rise hero-rise-delay-1 max-w-[34rem] xl:max-w-[40rem]">
                  {site.headline}
                </h1>
                <p className="body-3 hero-rise hero-rise-delay-2 mt-5 max-w-[34rem] text-muted">
                  {site.summary}
                </p>
                <div className="hero-rise hero-rise-delay-3 mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
                  <a href="#work" className="btn-primary" data-cta="hero-projects">
                    View Projects
                    <ArrowRight size={20} weight="bold" className="btn-arrow" />
                  </a>
                  <a
                    href={site.resumePath}
                    download
                    className="btn-secondary"
                    data-cta="hero-resume"
                  >
                    <DownloadSimple size={20} weight="bold" className="mr-2" />
                    Download Resume
                  </a>
                  <a href="#contact" className="btn-secondary" data-cta="hero-contact">
                    Contact Me
                  </a>
                </div>
                <p className="caption-2 hero-rise hero-rise-delay-4 mt-6 flex items-center gap-2 text-muted">
                  <ChatCircleDots size={18} />
                  Based in {site.location}. Open to senior engineering roles and scoped freelance
                  work.
                </p>
              </div>

              <div className="hero-rise hero-rise-delay-2 flex flex-col gap-6 lg:col-span-6 xl:col-span-5">
                <figure className="overflow-hidden rounded-2xl border border-white/12 bg-surface shadow-[0_20px_48px_rgba(0,0,0,0.28)]">
                  <div className="relative aspect-[4/5] w-full bg-surface-2 sm:aspect-[5/6]">
                    <LightboxImage
                      src={site.portraitPath}
                      alt={`${site.displayName}, ${site.role}`}
                      fill
                      priority
                      className="object-cover object-top"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                    />
                  </div>
                  <figcaption className="border-t border-white/10 px-4 py-3.5 sm:px-5">
                    <p className="title-3 text-white">{site.displayName}</p>
                    <p className="caption-2 mt-1 text-muted">
                      {site.role} · {site.location}
                    </p>
                  </figcaption>
                </figure>

                {featuredImage ? (
                  <div className="group overflow-hidden rounded-2xl border border-white/12 bg-surface transition duration-500 ease-out-soft hover:border-white/25 hover:shadow-[0_20px_48px_rgba(0,0,0,0.35)]">
                    <div className="grid sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
                      <div className="relative aspect-video overflow-hidden bg-surface-2 sm:aspect-auto sm:min-h-[140px]">
                        <LightboxImage
                          src={featuredImage.src}
                          alt={featuredImage.alt}
                          fill
                          className="object-cover object-top transition duration-700 ease-out-soft group-hover:scale-[1.03]"
                          sizes="(max-width: 640px) 100vw, 20vw"
                        />
                      </div>
                      <div className="flex flex-col justify-center px-4 py-4 sm:px-5">
                        <p className="caption-4 text-accent">{featuredProject.visibility}</p>
                        <p className="title-3 mt-1 text-white">{featuredProject.name}</p>
                        <p className="body-6 mt-1.5 line-clamp-2 text-muted">
                          {featuredProject.capabilities[2] ?? featuredProject.summary}
                        </p>
                        <a
                          href="/proof-of-work/playwright-automation"
                          data-cta="hero-featured-proof-of-work"
                          className="caption-2 mt-3 inline-flex w-fit items-center gap-1.5 text-white transition duration-300 ease-out-soft hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                          View case study
                          <ArrowRight
                            size={16}
                            weight="bold"
                            className="transition duration-300 ease-out-soft group-hover:translate-x-0.5"
                          />
                        </a>
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>

            <ul className="hero-rise hero-rise-delay-4 mt-12 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-3 sm:gap-8">
              {impactStats.map((stat) => (
                <li key={stat.label} className="min-w-0">
                  <p className="heading-5 text-accent">{stat.value}</p>
                  <p className="caption-2 mt-2 text-muted">{stat.label}</p>
                </li>
              ))}
            </ul>

            <article className="hero-rise hero-rise-delay-4 mt-8 overflow-hidden rounded-2xl border border-white/12 bg-surface transition duration-500 ease-out-soft hover:border-white/25 hover:shadow-[0_20px_48px_rgba(0,0,0,0.35)]">
              <div className="grid gap-0 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
                <div className="relative aspect-video bg-surface-2 md:aspect-auto md:min-h-[220px]">
                  <LightboxImage
                    src={playwrightProofThumb}
                    alt="Playwright proof-of-work screenshot from verified automation workflow"
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="flex flex-col justify-between gap-4 px-5 py-5 sm:px-6 sm:py-6">
                  <div>
                    <p className="caption-4 text-accent">Proof of Work</p>
                    <h2 className="heading-5 mt-2 text-white">Playwright Automation Engineering</h2>
                    <p className="body-6 mt-3 text-muted">
                      15 verified smoke tests passed across two demonstration applications,
                      supported by browser recordings, screenshots and test reports.
                    </p>
                  </div>
                  <a
                    href="/proof-of-work/playwright-automation"
                    data-cta="home-playwright-proof-card"
                    className="btn-primary w-fit"
                  >
                    View Case Study
                    <ArrowRight size={20} weight="bold" className="btn-arrow" />
                  </a>
                </div>
              </div>
            </article>
          </div>
        </section>

        <TaglineReveal />

        <section id="experience" className="band scroll-mt-24">
          <div className="band-inner py-14 sm:py-18">
            <Reveal>
              <h2 className="heading-4 text-white">About and experience</h2>
              <p className="body-3 mt-4 max-w-2xl text-muted">
                Senior Product Engineer focused on enterprise SaaS, full-stack delivery, AI
                applications, and Playwright automation.
              </p>
              <ol className="mt-9 space-y-4">
                {experience.map((job) => (
                  <li key={job.company} className="surface-card p-5 sm:p-6">
                    <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                      <div className="min-w-0">
                        <h3 className="title-1 text-white">{job.title}</h3>
                        <p className="body-6 mt-1 text-accent">{job.company}</p>
                      </div>
                      <div className="caption-2 shrink-0 text-muted sm:text-right">
                        <p>{job.duration}</p>
                        <p>{job.location}</p>
                      </div>
                    </div>
                    <p className="body-6 mt-4 text-muted">{job.summary}</p>
                    <ul className="mt-3.5 space-y-2">
                      {job.bullets.map((bullet) => (
                        <li key={bullet} className="body-6 flex gap-2 text-muted">
                          <CheckCircle size={18} className="mt-0.5 shrink-0 text-accent" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        <WorkCases />

        <section id="skills" className="band scroll-mt-24">
          <div className="band-inner py-14 sm:py-18">
            <Reveal>
              <h2 className="heading-4 text-white">Technical skills</h2>
              <p className="body-3 mt-4 max-w-2xl text-muted">
                Practical tools used across enterprise product work, AI systems, and automation.
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {skillGroups.map((group) => (
                  <div key={group.title} className="surface-card p-4 sm:p-5">
                    <h3 className="title-2 text-white">{group.title}</h3>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="caption-4 rounded-lg border border-white/10 bg-surface-2 px-2.5 py-1 text-muted"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section id="packages" className="band band-alt scroll-mt-24">
          <div className="band-inner py-14 sm:py-18">
            <Reveal>
              <h2 className="heading-4 text-white">Freelance services</h2>
              <p className="body-3 mt-4 max-w-2xl text-muted">
                Fixed starting packages for RAG assistants, Playwright automation, and focused web
                apps. Scope stays written. Extra work is quoted before it begins.
              </p>
              <div className="mt-8 grid gap-3 lg:grid-cols-3">
                {packages.map((pkg) => {
                  const Icon = packageIcons[pkg.id];
                  return (
                    <article key={pkg.id} className="surface-card flex flex-col p-5">
                      <Icon size={28} className="text-accent" />
                      <h3 className="title-1 mt-3 text-white">{pkg.name}</h3>
                      <p className="body-6 mt-2 text-muted">{pkg.blurb}</p>
                      <p className="title-2 mt-5 text-white">{pkg.price}</p>
                      <p className="caption-2 text-muted">{pkg.delivery}</p>
                      <ul className="mt-3 flex flex-1 flex-col gap-1.5">
                        {pkg.outcomes.map((outcome) => (
                          <li key={outcome} className="body-6 flex gap-2 text-muted">
                            <CheckCircle size={18} className="mt-0.5 shrink-0 text-accent" />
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
                        data-cta={`package-${pkg.id}`}
                        className="button-sm mt-5 inline-flex items-center justify-center rounded-xl bg-white px-4 py-3 text-black transition duration-300 ease-out-soft hover:bg-white/90 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      >
                        {pkg.cta}
                      </a>
                    </article>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </section>

        <section id="process" className="band scroll-mt-24">
          <div className="band-inner py-14 sm:py-18">
            <Reveal>
              <h2 className="heading-4 text-white">How I work</h2>
              <p className="body-3 mt-4 max-w-2xl text-muted">
                A clear delivery process for freelance engagements. Work starts after written
                scope and 50% advance.
              </p>
              <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {processSteps.map((item) => (
                  <li key={item.step} className="surface-card p-4 sm:p-5">
                    <p className="caption-4 font-mono text-accent">{item.step}</p>
                    <p className="title-1 mt-2 text-white">{item.title}</p>
                    <p className="body-6 mt-1.5 text-muted">{item.detail}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        <section id="faq" className="band band-alt scroll-mt-24">
          <div className="band-inner py-14 sm:py-18">
            <Reveal>
              <h2 className="heading-4 text-white">FAQ</h2>
              <p className="body-3 mt-4 max-w-2xl text-muted">
                Straight answers before you message. Still unsure? Ask on WhatsApp or email.
              </p>
              <div className="mt-8">
                <FaqList />
              </div>
            </Reveal>
          </div>
        </section>

        <section id="contact" className="band scroll-mt-24">
          <div className="band-inner py-14 sm:py-18">
            <Reveal>
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-surface px-6 py-10 sm:px-10">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_80%_at_0%_0%,rgba(126,200,184,0.12),transparent_55%)]"
                />
                <div className="relative">
                  <h2 className="heading-4 max-w-[680px] text-white">
                    Let&apos;s talk about roles,
                    <br />
                    products, or a scoped build
                  </h2>
                  <p className="body-3 mt-4 max-w-xl text-muted">
                    Recruiters and clients can reach me by email or WhatsApp. Share a short brief
                    and I will reply with next steps.
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <a
                      href={whatsappHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cta="contact-whatsapp"
                      className="btn-primary"
                    >
                      Message on WhatsApp
                      <ArrowRight size={20} weight="bold" className="btn-arrow" />
                    </a>
                    <a
                      href={`mailto:${site.email}`}
                      data-cta="contact-email"
                      className="btn-secondary"
                    >
                      Email {site.email}
                    </a>
                    <a
                      href={site.resumePath}
                      download
                      data-cta="contact-resume"
                      className="btn-secondary"
                    >
                      Download Resume
                    </a>
                  </div>
                  <div className="caption-2 mt-5 space-y-2 text-muted">
                    <p>
                      Secondary:{" "}
                      <a
                        href={`mailto:${site.emailSecondary}`}
                        data-cta="contact-email-secondary"
                        className="text-white underline underline-offset-4 transition duration-300 ease-out-soft hover:text-accent"
                      >
                        {site.emailSecondary}
                      </a>
                    </p>
                    <p>
                      Additional:{" "}
                      <a
                        href={`mailto:${site.emailAlt}`}
                        data-cta="contact-email-alt"
                        className="text-white underline underline-offset-4 transition duration-300 ease-out-soft hover:text-accent"
                      >
                        {site.emailAlt}
                      </a>
                    </p>
                    <p>Phone / WhatsApp: {site.phoneDisplay}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="band border-t border-white/10">
        <div className="band-inner flex flex-col gap-6 py-10 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="title-3 text-white">{site.brand}</p>
            <p className="caption-2 mt-2 text-muted">
              {site.role} · {site.tagline}
            </p>
            <p className="caption-2 mt-3 max-w-sm text-muted">
              <a
                href={`mailto:${site.email}`}
                data-cta="footer-email"
                className="text-white underline underline-offset-4 transition duration-300 ease-out-soft hover:text-accent"
              >
                {site.email}
              </a>
            </p>
            <p className="caption-2 mt-3 max-w-sm text-muted">
              Public claims and demos are reviewed before publication. Private projects stay
              labelled.
            </p>
          </div>
          <div className="flex flex-wrap gap-5">
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              data-cta="footer-whatsapp"
              className="caption-2 text-muted transition duration-300 ease-out-soft hover:text-accent"
            >
              WhatsApp
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              data-cta="footer-linkedin"
              className="caption-2 text-muted transition duration-300 ease-out-soft hover:text-accent"
            >
              LinkedIn
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              data-cta="footer-github"
              className="caption-2 text-muted transition duration-300 ease-out-soft hover:text-accent"
            >
              GitHub
            </a>
            <a
              href={site.resumePath}
              download
              data-cta="footer-resume"
              className="caption-2 text-muted transition duration-300 ease-out-soft hover:text-accent"
            >
              Resume
            </a>
            <a
              href="/privacy"
              className="caption-2 text-muted transition duration-300 ease-out-soft hover:text-accent"
            >
              Privacy
            </a>
            <a
              href="/terms"
              className="caption-2 text-muted transition duration-300 ease-out-soft hover:text-accent"
            >
              Terms
            </a>
          </div>
        </div>
      </footer>
      </div>
    </ImageLightboxProvider>
  );
}
