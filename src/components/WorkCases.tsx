import Image from "next/image";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { projects, whatsappHref } from "@/lib/site";
import { Reveal } from "@/components/Reveal";

export function WorkCases() {
  return (
    <section id="work" className="band band-alt scroll-mt-24">
      <div className="band-inner py-16 sm:py-20">
        <Reveal>
          <h2 className="heading-4 text-white">Selected work</h2>
          <p className="body-3 mt-4 max-w-2xl text-muted">
            Public evidence from shipped work. Ask on WhatsApp for a live walkthrough of this
            framework or a scoped demo for other packages.
          </p>

          <div className="mt-10 flex flex-col gap-12">
            {projects.map((project, index) => {
              const [hero, ...rest] = project.images;
              const proofLinks =
                "proofLinks" in project && project.proofLinks ? project.proofLinks : [];
              return (
                <article
                  key={project.slug}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-surface transition duration-500 ease-out-soft hover:border-white/20 hover:shadow-[0_20px_48px_rgba(0,0,0,0.35)]"
                >
                <div className="grid gap-0 lg:grid-cols-5">
                  <div
                    className={`relative aspect-video overflow-hidden bg-surface-2 lg:col-span-3 lg:aspect-auto lg:min-h-[320px] ${
                      index % 2 === 1 ? "lg:order-2" : ""
                    }`}
                  >
                    <Image
                      src={hero.src}
                      alt={hero.alt}
                      fill
                      className="object-cover object-top transition duration-700 ease-out-soft group-hover:scale-[1.03]"
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      priority={index === 0}
                    />
                  </div>

                  <div
                    className={`flex flex-col justify-between gap-6 p-6 sm:p-7 lg:col-span-2 ${
                      index % 2 === 1 ? "lg:order-1" : ""
                    }`}
                  >
                    <div>
                      <p className="caption-4 text-accent">{project.stack}</p>
                      <h3 className="heading-5 mt-2 text-white">{project.name}</h3>
                      <p className="body-6 mt-3 text-muted">{project.summary}</p>
                      <p className="body-6 mt-4 text-white">{project.outcome}</p>
                      {proofLinks.length > 0 ? (
                        <div className="mt-4 flex flex-wrap gap-3">
                          {proofLinks.map((link) => (
                            <a
                              key={link.href}
                              href={link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="caption-2 text-white underline underline-offset-4 transition duration-300 ease-out-soft hover:text-accent"
                            >
                              {link.label}
                            </a>
                          ))}
                        </div>
                      ) : null}
                    </div>

                    <div className="flex flex-col gap-4">
                      <div className={rest.length > 1 ? "grid grid-cols-2 gap-3" : undefined}>
                        {rest.map((image) => (
                          <div
                            key={image.src}
                            className="relative aspect-video overflow-hidden rounded-xl border border-white/10 bg-surface-2"
                          >
                            <Image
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
                      <a
                        href={whatsappHref(
                          `Hi Ashwini, I saw your ${project.name} screenshots. Can we do a quick walkthrough?`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="button-sm inline-flex w-fit items-center gap-2 rounded-xl bg-white px-4 py-3 text-black transition duration-300 ease-out-soft hover:bg-white/90 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      >
                        Ask for a live walkthrough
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
