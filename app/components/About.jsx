"use client"

import userTextAnimations from '../hooks/useTextAnimations'

export default function About() {

  const container = userTextAnimations();

  return (
    <section className="relative w-full overflow-hidden text-(--platinum) py-12" id="about">
      <div className="container">

        {/* Section Header */}
        <div ref={container} className="mb-20 flex items-center justify-between border-b border-(--border) pb-5">
          <span className="text-[11px] tracking-[2px] text-(--muted)" data-split="chars">
            03 / ABOUT ME
          </span>

          <span className="text-[11px] tracking-[2px] text-(--muted)" data-split="words">
            THE MIND BEHIND THE CODE
          </span>
        </div>

        {/* Main Heading */}
        <div className="mb-20">
          <h2 className="text-[clamp(48px,9vw,120px)] font-bold leading-[0.9] tracking-[-0.07em]">
            MORE THAN
            <span className="block text-(--muted)">
              JUST CODE.
            </span>
          </h2>
        </div>

        {/* Introduction */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-20">

          {/* Visual Placeholder */}
          <div className="flex aspect-square items-center justify-center overflow-hidden border border-(--border) bg-(--surface)">
            <div className="text-center">
              <span className="block text-7xl font-bold tracking-[-0.08em] text-(--chrome) md:text-9xl">
                {"</>"}
              </span>

              <span className="mt-5 block text-[10px] tracking-[3px] text-(--muted)">
                BUILD / THINK / CREATE
              </span>
            </div>
          </div>

          {/* About Text */}
          <div className="flex flex-col justify-center">
            <span className="mb-6 text-xs tracking-[2px] text-(--muted)">
              A LITTLE ABOUT ME
            </span>

            <h3 className="mb-6 text-2xl font-medium leading-snug tracking-tight md:text-3xl">
              Iam a Frontend Developer who enjoys turning ideas into
              functional digital experiences.
            </h3>

            <p className="max-w-lg text-sm leading-8 text-(--muted)">
              I enjoy solving problems, exploring new technologies, and
              building interfaces that balance thoughtful development
              with great user experiences.
            </p>

            <div className="mt-10 flex items-center gap-3">
              <span className="h-px w-10 bg-(--chrome)" />
              <span className="text-[10px] tracking-[2px] text-(--chrome)">
                ALWAYS BUILDING
              </span>
            </div>
          </div>
        </div>

        {/* Personal Traits */}
        <div className="mt-16">
          <div className="mb-10 flex items-center justify-between border-b border-(--border) pb-5">
            <span className="text-[11px] tracking-[2px] text-(--muted)">
              WHAT DEFINES MY APPROACH
            </span>

            <span className="text-[11px] text-(--muted)">
              01 — 03
            </span>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">

            <div className=" pt-6">
              <span className="text-xs text-(--muted)">01</span>

              <h3 className="mt-8 text-3xl font-semibold tracking-tight">
                CURIOUS<span className="text-(--chrome)">.</span>
              </h3>

              <p className="mt-4 text-sm leading-7 text-(--muted)">
                Always exploring new ideas, tools, and technologies.
              </p>
            </div>

            <div className=" pt-6">
              <span className="text-xs text-(--muted)">02</span>

              <h3 className="mt-8 text-3xl font-semibold tracking-tight">
                THINKER<span className="text-(--chrome)">.</span>
              </h3>

              <p className="mt-4 text-sm leading-7 text-(--muted)">
                Understanding problems before jumping into solutions.
              </p>
            </div>

            <div className=" pt-6">
              <span className="text-xs text-(--muted)">03</span>

              <h3 className="mt-8 text-3xl font-semibold tracking-tight">
                BUILDER<span className="text-(--chrome)">.</span>
              </h3>

              <p className="mt-4 text-sm leading-7 text-(--muted)">
                Turning concepts into real and functional products.
              </p>
            </div>

          </div>
        </div>

        {/* Platforms & Ecosystems */}
        <div className="mt-16">
        <div className="mb-10 border-b border-(--border) pb-5">
            <span className="text-[11px] tracking-[2px] text-(--muted)">
            PLATFORMS & ECOSYSTEMS
            </span>
        </div>

        <div className="mb-10">
            <h3 className="text-4xl font-semibold tracking-tight md:text-6xl">
            MORE WAYS TO BUILD.
            </h3>

            <p className="mt-5 max-w-xl text-sm leading-7 text-(--muted)">
            Working across custom development and established platforms
            to build and manage digital experiences.
            </p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
            { name: "WordPress", type: "CMS DEVELOPMENT" },
            { name: "Salla", type: "E-COMMERCE" },
            { name: "Shopify", type: "E-COMMERCE" },
            { name: "Zid", type: "E-COMMERCE" },
            ].map((platform, index) => (
            <div
                key={platform.name}
                className="border border-(--border) bg-(--surface) p-5 md:p-7"
            >
                <span className="text-xs text-(--muted)">
                0{index + 1}
                </span>

                <h4 className="mt-10 text-xl font-semibold tracking-tight md:text-2xl">
                {platform.name}
                </h4>

                <span className="mt-3 block text-[9px] tracking-[1.5px] text-(--muted)">
                {platform.type}
                </span>
            </div>
            ))}
        </div>
        </div>

      </div>
    </section>
  );
}
