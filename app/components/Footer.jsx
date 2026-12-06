
import Link from "next/link";

const whatsappMessage = encodeURIComponent(
  "أهلاً محمد، حابب أتكلم معاك بخصوص مشروع جديد."
);

const socialLinks = [
  { name: "LINKEDIN", href: "#" },
  { name: "GITHUB", href: "#" },
  { name: "WHATSAPP", href: `https://wa.me/201006830249?text=${whatsappMessage}` },
];

const navigation = [
  { name: "HOME", href: "/" },
  { name: "ABOUT", href: "/#about" },
  { name: "WORK", href: "/projects" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-(--border) bg-(--bg) pt-10 mt-32">

      <div className="container">

        {/* Contact CTA */}
        <div className="grid grid-cols-1 gap-12 border-b border-(--border) pb-20 md:grid-cols-2 md:pb-28">

          <div>
            <span className="text-[11px] tracking-[2px] text-(--muted)">
              HAVE A PROJECT IN MIND?
            </span>

            <h2 className="mt-8 text-[clamp(45px,7vw,90px)] font-semibold leading-[0.95] tracking-[-0.065em] text-(--platinum)">
              LET&apos;S MAKE
              <br />
              IT HAPPEN<span className="text-(--muted)">.</span>
            </h2>

            <a
              href="mailto:m.sallam1920@gmail.com"
              className="mt-10 inline-flex items-center gap-5 border border-(--chrome) px-7 py-5 text-[11px] tracking-[2px] text-(--platinum)"
            >
              LET&apos;S TALK
              
                        <svg fill="#ffffff" width="20px" height="20px" viewBox="0 0 256 256" id="Flat" xmlns="http://www.w3.org/2000/svg" stroke="#ffffff">

                        <g id="SVGRepo_bgCarrier" strokeWidth="0"/>

                        <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"/>

                        <g id="SVGRepo_iconCarrier">

                        <path d="M200,64V168a8,8,0,0,1-16,0V83.314L69.65674,197.65723a8.00018,8.00018,0,0,1-11.31348-11.31446L172.686,72H88a8,8,0,0,1,0-16H192A8.00039,8.00039,0,0,1,200,64Z"/> </g>

                        </svg>
            </a>
          </div>

          <div className="flex flex-col justify-end md:items-end">
            <p className="max-w-sm text-sm leading-7 text-(--muted) md:text-right">
              Have an idea, a project, or just want to connect?
              I&apos;m always open to interesting conversations and
              new opportunities.
            </p>

            <a
              href="mailto:m.sallam1920@gmail.com"
              className="mt-8 text-lg text-(--platinum) underline decoration-(--border) underline-offset-8"
            >
              m.sallam1920@gmail.com
            </a>
          </div>

        </div>

        {/* Footer Links */}
        <div className="grid grid-cols-2 gap-10 border-b border-(--border) py-12 md:grid-cols-3">

          {/* Navigation */}
          <div>
            <span className="text-[10px] tracking-[2px] text-(--muted)">
              NAVIGATION
            </span>

            <ul className="mt-6 space-y-4">
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-xs tracking-[1px] text-(--platinum) hover:text-(--muted)"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div>
            <span className="text-[10px] tracking-[2px] text-(--muted)">
              SOCIALS
            </span>

            <ul className="mt-6 space-y-4">
              {socialLinks.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs tracking-[1px] text-(--platinum) hover:text-(--muted)"
                  >
                    {social.name} 
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location */}
          <div className="col-span-2 md:col-span-1">
            <span className="text-[10px] tracking-[2px] text-(--muted)">
              BASED IN
            </span>

            <p className="mt-6 text-xs tracking-[1px] text-(--platinum)">
              EGYPT
            </p>

            <p className="mt-3 text-xs text-(--muted)">
              AVAILABLE FOR SELECT PROJECTS
            </p>
          </div>

        </div>
      </div>


    {/* Bottom Info */}
    <div className="flex flex-col gap-4 py-7 text-[10px] tracking-[1px] text-(--muted) md:flex-row items-center md:justify-between container">
        <span>© {new Date().getFullYear()} MOHAMED SALLAM All rights reserved.</span>

        <span>Developed by M.S</span>

    </div>

    </footer>
  );
}
