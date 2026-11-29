import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { LightboxImage } from "@/components/ImageLightbox";
import { Reveal } from "@/components/Reveal";
import { projects, whatsappHref } from "@/lib/site";

export function WorkCases() {
  return (
    <section id="work" className="band band-alt scroll-mt-24">
      <div className="band-inner py-14 sm:py-18">
        <Reveal>
          <h2 className="heading-4 text-white">Selected projects</h2>
          <p className="body-3 mt-4 max-w-2xl text-muted">
            Verified case studies with public evidence where available. Private work is labelled
            clearly and described without exposing private repositories or unavailable demos.
          </p>

          <div className="mt-9 flex flex-col gap-10">
            {projects.map((project, index) => {
              const images = project.images ?? [];
              const [hero, ...rest] = images;
              const proofLinks = project.proofLinks ?? [];
              const hasImages = Boolean(hero);

              return (
                <article
                  key={project.slug}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-surface transition duration-500 ease-out-soft hover:border-white/20 hover:shadow-[0_20px_48px_rgba(0,0,0,0.35)]"
                >
                  <div className={`grid gap-0 ${hasImages ? "lg:grid-cols-5" : ""}`}>
                    {hero ? (
                      <div
                        className={`relative aspect-video overflow-hidden bg-surface-2 lg:col-span-3 lg:aspect-auto lg:min-h-[260px] ${
                          index % 2 === 1 ? "lg:order-2" : ""
                        }`}
                      >
                        <LightboxImage
                          src={hero.src}
                          alt={hero.alt}
                          fill
                          className="object-cover object-top transition duration-700 ease-out-soft group-hover:scale-[1.03]"
                          sizes="(max-width: 1024px) 100vw, 60vw"
                          priority={index === 0}
                        />
                      </div>
                    ) : null}

                    <div
                      className={`flex flex-col justify-between gap-5 p-5 sm:p-6 ${
                        hasImages ? "lg:col-span-2" : ""
                      } ${hasImages && index % 2 === 1 ? "lg:order-1" : ""}`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="caption-4 rounded-lg border border-white/15 px-2.5 py-1 text-accent">
                            {project.visibility}
                          </span>
                          <span className="caption-4 rounded-lg border border-white/10 px-2.5 py-1 text-muted">
                            {project.status}
                          </span>
                        </div>
                        <p className="caption-4 mt-4 text-accent">{project.stack}</p>
                        <h3 className="heading-5 mt-2 text-white">{project.name}</h3>
                        <p className="body-6 mt-3 text-muted">{project.summary}</p>

                        <dl className="mt-5 space-y-4">
                          <div>
                            <dt className="caption-4 text-white">Problem</dt>
                            <dd className="body-6 mt-1 text-muted">{project.problem}</dd>
                          </div>
                          <div>
                            <dt className="caption-4 text-white">Solution</dt>
                            <dd className="body-6 mt-1 text-muted">{project.built}</dd>
                          </div>
                          <div>
                            <dt className="caption-4 text-white">My contribution</dt>
                            <dd className="body-6 mt-1 text-muted">{project.contribution}</dd>
                          </div>
                        </dl>

                        <ul className="mt-5 flex flex-wrap gap-2">
                          {project.capabilities.map((item) => (
                            <li
                              key={item}
                              className="caption-4 rounded-lg bg-surface-2 px-2.5 py-1.5 text-muted"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>

                        <p className="body-6 mt-5 text-white">{project.evidence}</p>
                        {project.outcome ? (
                          <p className="body-6 mt-3 text-muted">{project.outcome}</p>
                        ) : null}

                        {proofLinks.length > 0 ? (
                          <div className="mt-4 flex flex-wrap gap-3">
                            {proofLinks.map((link) => {
                              const isExternal =
                                link.href.startsWith("http://") || link.href.startsWith("https://");
                              return (
                              <a
                                key={link.href}
                                href={link.href}
                                target={isExternal ? "_blank" : undefined}
                                rel={isExternal ? "noopener noreferrer" : undefined}
                                data-cta={`project-${project.slug}`}
                                className="caption-2 text-white underline underline-offset-4 transition duration-300 ease-out-soft hover:text-accent"
                              >
                                {link.label}
                              </a>
                              );
                            })}
                          </div>
                        ) : null}
                      </div>

                      <div className="flex flex-col gap-4">
                        {rest.length > 0 ? (
                          <div className={rest.length > 1 ? "grid grid-cols-2 gap-3" : undefined}>
                            {rest.map((image) => (
                              <div
                                key={image.src}
                                className="relative aspect-video overflow-hidden rounded-xl border border-white/10 bg-surface-2"
                              >
                                <LightboxImage
                                  src={image.src}
                                  alt={image.alt}
                                  fill
                                  className="object-cover object-top transition duration-500 ease-out-soft hover:scale-[1.04]"
                                  sizes={
                                    rest.length > 1
                                      ? "(max-width: 1024px) 50vw, 20vw"
                                      : "(max-width: 1024px) 100vw, 40vw"
                                  }
                                />
                              </div>
                            ))}
                          </div>
                        ) : null}
                        <a
                          href={whatsappHref(project.ctaMessage)}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cta={`project-enquiry-${project.slug}`}
                          className="button-sm inline-flex w-fit items-center gap-2 rounded-xl bg-white px-4 py-3 text-black transition duration-300 ease-out-soft hover:bg-white/90 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                          {project.ctaLabel}
                          <ArrowRight
                            size={16}
                            weight="bold"
                            className="transition duration-300 ease-out-soft group-hover:translate-x-0.5"
                          />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
