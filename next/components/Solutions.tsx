"use client";

import { useI18n } from "./LanguageProvider";

const Solutions = () => {
  const { t } = useI18n();

  return (
    <section className="w-full py-20">
      <h2 className="heading">{t.solutions.heading}</h2>
      <div className="my-16 grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        {t.solutions.pillars.map((pillar, index) => (
          <div
            key={pillar.title}
            className="group rounded-3xl border border-neon/20 bg-black-100 p-8 relative overflow-hidden hover:border-neon/60 transition-colors"
          >
            <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-cyan/5 blur-2xl group-hover:bg-cyan/10 transition-colors" />
            <div className="relative z-10">
              <span className="text-sm font-bold text-neon">
                0{index + 1} / 03
              </span>
              <h3 className="mt-4 text-2xl font-bold text-white">
                {pillar.title}
              </h3>
              <p className="mt-4 text-sm text-white-100 leading-relaxed">
                {pillar.des}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {pillar.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-cyan/30 px-3 py-1 text-xs text-cyan"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Solutions;
