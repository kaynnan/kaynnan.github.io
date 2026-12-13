"use client";

import { gridItems } from "@/data";
import { useI18n } from "./LanguageProvider";
import { BentoGrid, BentoGridItem } from "./ui/BentoGrid";

const Grid = () => {
  const { t } = useI18n();

  return (
    <section id="about">
      <BentoGrid className="w-full py-20">
        {gridItems.map((item, i) => {
          const text = t.grid.cards.find((c) => c.id === item.id);
          return (
            <BentoGridItem
              id={item.id}
              key={i}
              title={text?.title ?? item.title}
              description={text?.description ?? item.description}
              className={item.className}
              img={item.img}
              imgClassName={item.imgClassName}
              titleClassName={item.titleClassName}
              spareImg={item.spareImg}
            />
          );
        })}
      </BentoGrid>
    </section>
  );
};

export default Grid;
