
"use client";

export default function Hero() {
  return (
    <section className="Hero relative isolate overflow-hidden md:min-h-[calc(100dvh-80px)] flex items-center">
      <div className="container">
        <div className="hero-content h-full w-full flex flex-col justify-center ">
            <span className="splitText mb-7 block text-[11px] tracking-[2px] text-[#858585]">
              CREATIVE FRONTEND DEVELOPER
            </span>

            <h1 className="flex w-fit max-w-full flex-col text-[clamp(38px,7.2vw,100px)] font-bold leading-[0.98] tracking-[-0.065em]">
              <span>I BUILD DIGITAL</span>
              <span>EXPERIENCES THAT</span>
              <span>FEEL AS GOOD AS</span>
              <span>THEY PERFORM.</span>
            </h1>

            <p className="mt-8 text-[10px]">
              THOUGHTFULLY CRAFTED. BUILT TO PERFORM.
            </p>
        </div>
      </div>
    </section>

    
  );
}



