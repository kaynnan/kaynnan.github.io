"use client";

import { FaLocationArrow } from "react-icons/fa6";

import { projects } from "@/data";
import { useI18n } from "./LanguageProvider";
import { PinContainer } from "./ui/Pin";

const RecentProjects = () => {
  const { t } = useI18n();

  return (
    <div id="projects" className="py-20">
      <h2 className="heading">
        {t.projects.heading.split(" ").slice(0, -2).join(" ")}{" "}
        <span className="text-neon">
          {t.projects.heading.split(" ").slice(-2).join(" ")}
        </span>
      </h2>
      <div className="flex flex-wrap items-center justify-center p-4 gap-16 mt-10">
        {projects.map((item) => {
          const text = t.projects.list.find((c) => c.id === item.id);
          const tags = text?.tags ?? [];
          return (
            <div
              className="lg:min-h-[32.5rem] h-[28rem] flex items-center justify-center sm:w-96 w-[80vw]"
              key={item.id}
            >
              <PinContainer title={text?.title ?? item.title} href={item.link}>
                <div className="relative flex items-center justify-center sm:w-96 w-[80vw] overflow-hidden h-[18vh] lg:h-[24vh] mb-6">
                  <div className="relative w-full h-full overflow-hidden lg:rounded-3xl bg-black-100">
                    <img src="/bg.png" alt="bgimg" />
                  </div>
                  <img
                    src={item.img}
                    alt="cover"
                    className="z-10 absolute bottom-0"
                  />
                </div>

                <h1 className="font-bold lg:text-2xl md:text-xl text-base line-clamp-1">
                  {text?.title ?? item.title}
                </h1>

                <p className="lg:text-lg lg:font-normal font-light text-sm text-white-100 line-clamp-3 my-3">
                  {text?.des ?? item.des}
                </p>

                <div className="flex flex-wrap gap-2 my-3">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-cyan/30 bg-cyan/5 px-3 py-1 text-xs text-cyan"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={`mailto:kaynnanx1@gmail.com?subject=${encodeURIComponent(t.projects.subject + ": " + (text?.title ?? item.title))}`}
                  className="flex items-center justify-center z-10 mt-4 text-neon font-semibold hover:text-cyan transition-colors"
                >
                  <span className="text-sm">{t.projects.ctaSimilar}</span>
                  <FaLocationArrow className="ms-2" color="#d4af37" />
                </a>
              </PinContainer>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RecentProjects;
