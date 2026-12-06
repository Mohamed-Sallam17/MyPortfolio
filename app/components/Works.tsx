
import Image from "next/image";
import { projects, homeProjectsLimit } from "../data/projects";

export default function SelectedWork() {
    const featuredProjects = projects
  .filter((project) => project.featured)
  .slice(0, homeProjectsLimit);

  return (
    <section className="relative px-5 py-28 md:px-10 md:py-40" id="work">
      <div className="mx-auto max-w-[1400px]">

        {/* Section Header */}
        <div className="mb-20 flex items-center justify-between border-b border-(--border) pb-5">
          <span className="text-[11px] tracking-[2px] text-(--muted)">
            SELECTED WORK
          </span>

          <span className="text-[11px] tracking-[1px] text-(--muted)">
            A COLLECTION OF PROJECTS
          </span>
        </div>

        {/* Intro */}
        <div className="mb-20 max-w-3xl">
          <h2 className="text-[clamp(42px,7vw,96px)] font-semibold leading-[0.95] tracking-[-0.065em] text-(--platinum)">
            SELECTED
            <br />
            WORK<span className="text-(--muted)">.</span>
          </h2>

          <p className="mt-8 max-w-lg text-sm leading-7 text-(--muted)">
            A selection of projects where design meets development,
            bringing ideas to life through thoughtful digital experiences.
          </p>
        </div>

        {/* Projects */}
        <div className="space-y-24 md:space-y-32">
          {featuredProjects.map((project, index) => (
            <article key={project.id} className="group">

              {/* Project Image */}
              <div className="relative overflow-hidden border border-(--border) bg-(--surface) w-full h-[250px] md:h-[500px]">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  sizes="(max-width: 768px) 100vw, 1400px"
                />

                <span className="absolute left-5 top-5 z-10 text-[11px] tracking-[2px] text-white">
                  0{index + 1}
                </span>
              </div>

              {/* Project Details */}
              <div className="mt-7 flex justify-between items-center flex-col-reverse md:flex-row gap-4">

                <div className="flex flex-col">
                    <div className="md:col-span-5">
                    <span className="text-[10px] tracking-[2px] text-(--muted)">
                        {project.category}
                    </span>

                    <h3 className="mt-3 text-3xl font-semibold tracking-tight text-(--platinum) md:text-5xl">
                        {project.name}
                    </h3>
                    </div>

                    <div className="md:col-span-4">
                    <p className="text-sm leading-7 text-(--muted)">
                        {project.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                        <span
                            key={tech}
                            className="border border-(--border) px-3 py-2 text-[10px] text-(--muted)"
                        >
                            {tech}
                        </span>
                        ))}
                    </div>
                    </div>
                </div>

                <div className="flex flex-col gap-4 items-end w-full">
                  <span className="text-xs text-(--muted)">
                    {project.year}
                  </span>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex gap-1 border-b border-(--chrome) pb-1 text-xs tracking-wide text-(--platinum) transition-colors hover:text-(--muted)"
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

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex gap-1 border-b border-(--border) pb-1 text-xs tracking-wide text-(--muted) transition-colors hover:text-(--platinum)"
                    >
                      VIEW SOURCE 

                      
                        <svg fill="var(--muted)" width="20px" height="20px" viewBox="0 0 256 256" id="Flat" xmlns="http://www.w3.org/2000/svg" stroke="#ffffff">

                        <g id="SVGRepo_bgCarrier" strokeWidth="0"/>

                        <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"/>

                        <g id="SVGRepo_iconCarrier">

                        <path d="M200,64V168a8,8,0,0,1-16,0V83.314L69.65674,197.65723a8.00018,8.00018,0,0,1-11.31348-11.31446L172.686,72H88a8,8,0,0,1,0-16H192A8.00039,8.00039,0,0,1,200,64Z"/> </g>

                        </svg>

                    </a>
                  )}
                </div>

              </div>
            </article>
          ))}
        </div>

        {/* View All Projects */}
        <div className="mt-20 flex justify-center">
            <a
                href="/projects"
                className="group flex items-center gap-5 border border-(--border) px-8 py-5 text-[11px] tracking-[2px] text-(--platinum) transition-colors duration-300 hover:bg-(--surface)"
            >
                VIEW ALL PROJECTS

                <span className="transition-transform duration-300 group-hover:translate-x-2">
                →
                </span>
            </a>
        </div>


        {/* Footer */}
        <div className="mt-12 flex flex-col gap-4 border-t border-(--border) pt-6 md:flex-row md:items-center md:justify-between">
          <span className="text-[10px] tracking-[2px] text-(--muted)">
            MORE PROJECTS COMING SOON
          </span>

          <span className="text-[10px] tracking-[1px] text-(--muted)">
            BUILT WITH INTENTION.
          </span>
        </div>

      </div>
    </section>
  );
}
