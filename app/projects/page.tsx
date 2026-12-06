
import Image from "next/image";
import Link from "next/link";
import { projects } from "../data/projects";

export default function ProjectsPage() {
  return (
    <main className="pt-10">
      <div className="container">

        {/* Intro */}
        <div className="mb-20 mt-16 md:mt-24">
          <h1 className="text-[clamp(48px,9vw,120px)] font-semibold leading-[0.9] tracking-[-0.07em] text-(--platinum)">
            ALL
            PROJECTS<span className="text-(--muted)">.</span>
          </h1>

          <div className="mt-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <p className="max-w-lg text-sm leading-7 text-(--muted)">
              A collection of digital experiences, websites, and
              creative projects built with intention and attention
              to detail.
            </p>

            <span className="text-[10px] tracking-[2px] text-(--muted)">
              EXPLORE THE COLLECTION ↓
            </span>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-16 md:grid-cols-2 md:gap-y-24">

          {projects.map((project, index) => (
            <article key={project.id} className="group">

              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden border border-(--border) bg-(--surface)">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />

                <span className="absolute left-5 top-5 z-10 text-[11px] tracking-[2px] text-white">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              {/* Project Info */}
              <div className="mt-6">

                <div className="flex items-center justify-between gap-4">
                  <span className="text-[10px] tracking-[2px] text-(--muted)">
                    {project.category}
                  </span>

                  <span className="text-[10px] tracking-[1px] text-(--muted)">
                    {project.year}
                  </span>
                </div>

                <h2 className="mt-3 text-2xl font-semibold tracking-tight text-(--platinum) md:text-3xl">
                  {project.name}
                </h2>

                <p className="mt-4 max-w-lg text-sm leading-7 text-(--muted)">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-(--border) px-3 py-2 text-[10px] text-(--muted)"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 inline-flex items-center gap-3 border-b border-(--border) pb-2 text-[10px] tracking-[2px] text-(--platinum) transition-colors hover:border-(--chrome) hover:text-(--chrome)"
                  >
                    VIEW LIVE PROJECT

                        <svg fill="#ffffff" width="20px" height="20px" viewBox="0 0 256 256" id="Flat" xmlns="http://www.w3.org/2000/svg" stroke="#ffffff">

                        <g id="SVGRepo_bgCarrier" strokeWidth="0"/>

                        <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"/>

                        <g id="SVGRepo_iconCarrier">

                        <path d="M200,64V168a8,8,0,0,1-16,0V83.314L69.65674,197.65723a8.00018,8.00018,0,0,1-11.31348-11.31446L172.686,72H88a8,8,0,0,1,0-16H192A8.00039,8.00039,0,0,1,200,64Z"/> </g>

                        </svg>      

                  </a>
                )}

              </div>
            </article>
          ))}

        </div>

        {/* Bottom Navigation */}
        <div className="mt-12 flex items-center justify-between border-t border-(--border) pt-7">
          <Link
            href="/"
            className="text-[10px] tracking-[2px] text-(--muted) transition-colors hover:text-(--platinum)"
          >
            ← BACK TO HOME
          </Link>

          <span className="text-[10px] tracking-[2px] text-(--muted)">
            END OF COLLECTION
          </span>
        </div>

      </div>
    </main>
  );
}
