"use client";

import { FaLocationArrow } from "react-icons/fa6";

import { socialMedia } from "@/data";
import { useI18n } from "./LanguageProvider";
import MagicButton from "./MagicButton";

const Footer = () => {
  const { t } = useI18n();

  return (
    <footer className="w-full pt-20 pb-10" id="contact">
      <div className="w-full absolute left-0 -bottom-72 min-h-96">
        <img src="/footer-grid.svg" alt="grid" className="w-full h-full opacity-50" />
      </div>

      <div className="flex flex-col items-center">
        <h2 className="heading lg:max-w-[45vw]">{t.footer.heading}</h2>
        <p className="text-white-200 md:mt-10 my-5 text-center">
          {t.footer.intro}
        </p>
        <a href={`mailto:${t.footer.email}`}>
          <MagicButton
            title={t.footer.cta}
            icon={<FaLocationArrow />}
            position="right"
          />
        </a>
        <a
          href={`mailto:${t.footer.email}`}
          className="mt-6 text-neon text-lg md:text-xl"
        >
          {t.footer.email}
        </a>
      </div>

      <div className="flex mt-16 md:flex-row flex-col justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <p className="md:text-base text-sm md:font-normal font-light">
            {t.footer.copyright}
          </p>
          <p className="mt-1 text-xs text-white-200">
            {t.footer.signature}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-cyan">
          <a href="https://github.com/kaynnan" target="_blank" rel="noopener noreferrer" className="hover:text-neon">GitHub</a>
          <a href="https://linkedin.com/in/kaynnanbardauil" target="_blank" rel="noopener noreferrer" className="hover:text-neon">LinkedIn</a>
          <a href="https://www.workana.com/freelancer/a1292a22656bc7a7d133d85385ff4b7b" target="_blank" rel="noopener noreferrer" className="hover:text-neon">Workana</a>
        </div>

        <div className="flex items-center md:gap-3 gap-6">
          {socialMedia.map((info) => (
            <a
              key={info.id}
              href={info.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={info.id === 1 ? "GitHub" : info.id === 2 ? "LinkedIn" : info.id === 3 ? "WhatsApp" : "Workana"}
              className="w-10 h-10 cursor-pointer flex justify-center items-center backdrop-filter backdrop-blur-lg saturate-180 bg-opacity-75 bg-black-200 rounded-lg border border-black-300"
            >
              <img src={info.img} alt="social icon" width={20} height={20} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
