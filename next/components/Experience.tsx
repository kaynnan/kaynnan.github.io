"use client";

import { workExperience } from "@/data";
import { useI18n } from "./LanguageProvider";
import { Button } from "./ui/MovingBorders";

const Experience = () => {
  const { t } = useI18n();

  return (
    <div className="py-20 w-full">
      <h1 className="heading">
        {t.experience.heading.split(" ").slice(0, -1).join(" ")}{" "}
        <span className="text-neon">
          {t.experience.heading.split(" ").slice(-1)[0]}
        </span>
      </h1>

      <div className="w-full mt-12 grid lg:grid-cols-4 grid-cols-1 gap-10">
        {workExperience.map((card) => {
          const text = t.experience.cards.find((c) => c.id === card.id);
          return (
            <Button
              key={card.id}
              duration={Math.floor(Math.random() * 10000) + 10000}
              borderRadius="1.75rem"
              style={{
                background: "#07090e",
                backgroundColor: "linear-gradient(90deg,#07090e 0%,#0d1119 100%)",
                borderRadius: "calc(1.75rem* 0.96)",
              }}
              className="flex-1 text-black dark:text-white border-neutral-200 dark:border-slate-800"
            >
              <div className="flex lg:flex-row flex-col lg:items-center p-3 py-6 md:p-5 lg:p-10 gap-2">
                <img
                  src={card.thumbnail}
                  alt={text?.title ?? ""}
                  className="lg:w-32 md:w-20 w-16"
                />
                <div className="lg:ms-5">
                  <h1 className="text-start text-xl md:text-2xl font-bold">
                    {text?.title ?? ""}
                  </h1>
                  <p className="text-start text-white-100 mt-3 font-semibold">
                    {text?.desc ?? ""}
                  </p>
                </div>
              </div>
            </Button>
          );
        })}
      </div>
    </div>
  );
};

export default Experience;
