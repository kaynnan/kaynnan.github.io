"use client";

import { FaLocationArrow } from "react-icons/fa6";

import MagicButton from "./MagicButton";
import { useI18n } from "./LanguageProvider";
import { Spotlight } from "./ui/Spotlight";
import { TextGenerateEffect } from "./ui/TextGenerateEffect";

const Hero = () => {
  const { t } = useI18n();

  return (
    <div id="top" className="pb-20 pt-36">
      <div>
        <Spotlight
          className="-top-40 -left-10 md:-left-32 md:-top-20 h-screen"
          fill="#00f0ff"
        />
        <Spotlight className="h-[80vh] w-[50vw] top-10 left-full" fill="#d4af37" />
        <Spotlight className="left-80 top-28 h-[80vh] w-[50vw]" fill="#00f0ff" />
      </div>

      <div className="h-screen w-full dark:bg-black-100 bg-white dark:bg-grid-white/[0.03] bg-grid-black-100/[0.2] absolute top-0 left-0 flex items-center justify-center">
        <div className="absolute pointer-events-none inset-0 flex items-center justify-center dark:bg-black-100 bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />
      </div>

      <div className="flex justify-center relative my-20 z-10">
        <div className="max-w-[89vw] md:max-w-3xl lg:max-w-[65vw] flex flex-col items-center justify-center">
          <p className="uppercase tracking-widest text-xs text-center text-cyan max-w-xl">
            {t.hero.eyebrow}
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <span className="rounded-full border border-neon/40 bg-neon/10 px-4 py-1 text-xs font-semibold text-neon">
              {t.hero.founderBadge}
            </span>
            <span className="flex items-center gap-2 rounded-full border border-cyan/40 bg-cyan/10 px-4 py-1 text-xs font-semibold text-cyan">
              <span className="h-2 w-2 rounded-full bg-cyan animate-pulse" />
              {t.hero.availability}
            </span>
          </div>

          <TextGenerateEffect
            words={t.hero.title}
            className="text-center text-[40px] md:text-5xl lg:text-6xl mt-6"
          />

          <p className="text-center md:tracking-wider mb-4 mt-4 text-sm md:text-lg lg:text-xl text-white-100">
            {t.hero.intro}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full mt-4">
            <a
              href={`mailto:kaynnanx1@gmail.com?subject=${encodeURIComponent(t.hero.ctaQuote + " · NEXUS SOLUTIONS")}`}
              className="w-full sm:w-auto"
            >
              <MagicButton
                title={t.hero.ctaQuote}
                icon={<FaLocationArrow />}
                position="right"
              />
            </a>
            <a href="#projects" className="w-full sm:w-auto">
              <MagicButton
                title={t.hero.ctaProjects}
                icon={<FaLocationArrow />}
                position="right"
                otherClasses="border border-cyan/50 text-cyan"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
