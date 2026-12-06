
"use client";

import Link from "next/link";
import { useState } from "react";

function HeaderNav() {
  const [openNav, setOpenNav] = useState(false);

  return (
    <header className="relative z-20 h-20">
      <div className="container h-full">
        <div className="main-nav flex h-full items-center justify-between px-2">
          <div className="logo w-15">
            <Link href="/">
              <img src="/logo.png" alt="logo" className="h-full w-full" />
            </Link>
          </div>

          <button
            className="menu-icon flex cursor-pointer flex-col gap-2"
            aria-label="Toggle Navigation"
            aria-expanded={openNav}
            onClick={() => setOpenNav((prev) => !prev)}
          >
            <span></span>
            <span></span>
          </button>

          <div
            className={`menu-nav fixed inset-0 z-30 h-dvh w-full bg-black transition-all duration-500 ${
              openNav
                ? "translate-y-0 opacity-100 pointer-events-auto"
                : "-translate-y-full opacity-0 pointer-events-none"
            }`}
          >
            <div className="relative flex h-full w-full items-center justify-start px-4">

              <ul className="flex flex-col gap-10">
                <li className="text-6xl font-bold italic md:text-8xl">
                  <Link href="/" onClick={() => setOpenNav(false)}>
                    Home
                  </Link>
                </li>

                <li className="text-6xl font-bold italic md:text-8xl">
                  <Link href="/projects" onClick={() => setOpenNav(false)}>
                    Work
                  </Link>
                </li>

                <li className="text-6xl font-bold italic md:text-8xl">
                  <Link href="/#tech" onClick={() => setOpenNav(false)}>
                    Skills
                  </Link>
                </li>
              </ul>

              <button
                className="absolute right-5 top-5 cursor-pointer"
                aria-label="Close Navigation"
                onClick={() => setOpenNav(false)}
              >
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="1"
                >
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default HeaderNav;
