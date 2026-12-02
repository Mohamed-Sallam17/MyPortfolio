
"use client";

import { useMemo } from "react";
import Particles from "@tsparticles/react";
import type { ISourceOptions } from "@tsparticles/engine";

export default function ParticleText() {
  const options: ISourceOptions = useMemo(
    () => ({
      fullScreen: {
        enable: false,
      },

      background: {
        color: {
          value: "transparent",
        },
      },

      fpsLimit: 60,
      detectRetina: true,

      particles: {
        number: {
          value: 1100,
          density: {
            enable: true,
          },
        },

        color: {
          value: ["#FFFFFF", "#C0C4C9", "#858B91", "#E5E7EB"],
        },

        shape: {
          type: "circle",
        },

        opacity: {
          value: {
            min: 0.35,
            max: 1,
          },
        },

        size: {
          value: {
            min: 1,
            max: 2.8,
          },
        },

        move: {
          enable: true,
          speed: 0.35,
          direction: "none",
          random: false,
          straight: false,
          outModes: {
            default: "bounce",
          },
        },
      },

      interactivity: {
        detectsOn: "canvas",

        events: {
          onHover: {
            enable: true,
            mode: "repulse",
          },
        },

        modes: {
          repulse: {
            distance: 150,
            duration: 0.4,
            factor: 8,
            speed: 1,
          },
        },
      },

      canvasMask: {
        enable: true,

        position: {
          x: 50,
          y: 50,
        },

        scale: 1,

        text: {
          value: "SALLAM",
          font: "Arial",
          style: "",
          weight: "900",
          size: 230,
          color: "#FFFFFF",
        },

        override: {
          color: false,
          opacity: false,
        },
      },
    }),
    []
  );

  return (
    <div className="particle-text w-full h-full">
      <Particles
        id="sallam-particles"
        options={options}
      />
    </div>
  );
}
