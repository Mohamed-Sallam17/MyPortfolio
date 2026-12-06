
const toolGroups = [
  {
    number: "01",
    title: "FRONTEND DEVELOPMENT",
    tools: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    number: "02",
    title: "CMS & E-COMMERCE",
    tools: [
      "WordPress",
      "WooCommerce",
      "Salla",
      "Shopify",
      "Zid",
    ],
  },
  {
    number: "03",
    title: "TOOLS & WORKFLOW",
    tools: [
      "Git",
      "Figma",
      "GSAP",
    ],
  },
];

export default function TechStack() {
  return (
    <section className="w-full bg-(--bg) px-6 py-32 text-(--platinum) md:px-12 lg:px-20" id="tech">
      <div className="mx-auto max-w-7xl">

        {/* Section Header */}
        <div className="mb-20 flex items-center justify-between border-b border-(--border) pb-5">
          <span className="text-[11px] tracking-[2px] text-(--muted)">
            TOOLS
          </span>

          <span className="text-[11px] tracking-[2px] text-(--muted)">
            MY TECH STACK
          </span>
        </div>

        {/* Introduction */}
        <div className="mb-20">
          <h2 className="text-[clamp(48px,8vw,110px)] font-bold leading-[0.9] tracking-[-0.07em]">
            TOOLS OF
            <span className="block text-(--muted)">
              THE TRADE.
            </span>
          </h2>

          <p className="mt-8 max-w-xl text-sm leading-8 text-(--muted)">
            The technologies and tools I use to turn ideas into
            functional digital experiences.
          </p>
        </div>

        {/* Tool Groups */}
        <div className="space-y-16">
          {toolGroups.map((group) => (
            <div
              key={group.number}
              className="grid grid-cols-1 gap-8 border-t border-(--border) pt-6 md:grid-cols-[1fr_2fr]"
            >
              {/* Group Info */}
              <div>
                <span className="text-xs text-(--muted)">
                  {group.number}
                </span>

                <h3 className="mt-4 text-sm font-medium tracking-[1.5px]">
                  {group.title}
                </h3>
              </div>

              {/* Tools */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {group.tools.map((tool) => (
                  <div
                    key={tool}
                    className="flex min-h-20 items-center border border-(--border) bg-(--surface) px-5 transition-colors duration-300 hover:border-(--chrome)"
                  >
                    <span className="text-sm font-medium tracking-wide text-(--platinum)">
                      {tool}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Note */}
        <div className="mt-20 flex flex-col gap-4 border-t border-(--border) pt-6 md:flex-row md:items-center md:justify-between">
          <span className="text-[11px] tracking-[2px] text-(--muted)">
            ALWAYS EXPLORING
          </span>

          <p className="text-xs text-(--muted)">
            Learning, experimenting, and improving with every project.
          </p>
        </div>

      </div>
    </section>
  );
}
