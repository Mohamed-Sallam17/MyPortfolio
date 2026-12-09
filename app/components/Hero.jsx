
"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP,SplitText,ScrollTrigger);

export default function Hero() {
  
const containerSplit = useRef(null);

useGSAP(() => {

  const split = new SplitText(".split-text",{
    type: "chars",
  })

  gsap.to(split.chars, {
    opacity: 0,
    duration: 1,
    stagger:0.03,
    ease:"power3.out",

    scrollTrigger:{
      trigger: ".split-text",
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse",
    }

  });

  return ()=> split.revert();


}, {
  scope: containerSplit,
});

  return (
    <section className="Hero relative isolate overflow-hidden md:min-h-[calc(100dvh-80px)] flex items-center">
      <div className="container">
        <div ref={containerSplit} className="hero-content h-full w-full flex flex-col justify-center">
            <span className="split-text mb-7 block text-[11px] tracking-[2px] text-[#858585]">
              CREATIVE FRONTEND DEVELOPER
            </span>

            <h1 className="split-text flex w-fit max-w-full flex-col text-[clamp(38px,7.2vw,100px)] font-bold leading-[0.98] tracking-[-0.065em]">
              <span>I BUILD DIGITAL</span>
              <span>EXPERIENCES THAT</span>
              <span>FEEL AS GOOD AS</span>
              <span>THEY PERFORM.</span>
            </h1>

            <p className="split-text mt-8 text-[10px]">
              THOUGHTFULLY CRAFTED. BUILT TO PERFORM.
            </p>

        </div>
      </div>
    </section>

    
  );
}



