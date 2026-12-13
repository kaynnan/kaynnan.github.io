"use client";
import React from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useI18n } from "@/components/LanguageProvider";
import type { Lang } from "@/data/copy";

export const FloatingNav = ({
  navItems,
  className,
}: {
  navItems: readonly {
    key: "about" | "projects" | "posts" | "contact";
    link: string;
    icon?: JSX.Element;
  }[];
  className?: string;
}) => {
  const { scrollYProgress } = useScroll();
  const { lang, setLang, t } = useI18n();

  const [visible, setVisible] = React.useState(true);

  useMotionValueEvent(scrollYProgress, "change", (current) => {
    if (typeof current === "number") {
      const direction = current - scrollYProgress.getPrevious()!;
      if (scrollYProgress.get() < 0.05) setVisible(true);
      else setVisible(direction < 0);
    }
  });

  const languages: Lang[] = ["pt", "en"];

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{ opacity: 1, y: -100 }}
        animate={{ y: visible ? 0 : -100, opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        className={cn(
          "flex max-w-fit md:min-w-[70vw] lg:min-w-fit fixed z-[5000] top-10 inset-x-0 mx-auto px-4 md:px-8 py-3 rounded-lg border border-black/.1 shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02)] items-center justify-center gap-4 md:gap-6",
          className
        )}
        style={{
          backdropFilter: "blur(16px) saturate(180%)",
          backgroundColor: "rgba(7, 9, 14, 0.85)",
          borderRadius: "12px",
          border: "1px solid rgba(212, 175, 55, 0.25)",
        }}
      >
        <a href="#top" className="flex items-center gap-2 shrink-0">
          <img
            src="/assets/k-symbol.svg"
            alt="NEXUS SOLUTIONS"
            width={34}
            height={34}
          />
          <span className="text-sm font-bold tracking-wide text-neon whitespace-nowrap">
            NEXUS SOLUTIONS
          </span>
        </a>

        {navItems.map((navItem) => (
          <Link
            key={navItem.key}
            href={navItem.link}
            className={cn(
              "relative dark:text-neutral-50 items-center flex space-x-1 text-neutral-600 dark:hover:text-neon hover:text-neon"
            )}
          >
            <span className="block sm:hidden">{navItem.icon}</span>
            <span className="text-sm !cursor-pointer">{t.nav[navItem.key]}</span>
          </Link>
        ))}

        <div className="flex items-center gap-1 border-l border-white/15 pl-3">
          {languages.map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setLang(l)}
              aria-pressed={lang === l}
              className={cn(
                "text-xs font-semibold uppercase px-2 py-1 rounded transition-colors",
                lang === l
                  ? "bg-neon text-black-100"
                  : "text-white-200 hover:text-neon"
              )}
            >
              {l}
            </button>
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
