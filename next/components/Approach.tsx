"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";

import { CanvasRevealEffect } from "./ui/CanvasRevealEffect";

const cards = [
  {
    title: "Plan & Design",
    order: "Phase 1",
    des: "We map goals, constraints and the shape of the system before a line of code. Scope, stack and delivery plan go on paper first.",
    containerClassName: "bg-emerald-900 rounded-3xl overflow-hidden",
    colors: undefined,
  },
  {
    title: "Build & Update",
    order: "Phase 2",
    des: "RFCs and ADRs record every decision. I build in small verified steps and keep you updated from first sketch to review.",
    containerClassName: "bg-black-100 rounded-3xl overflow-hidden",
    colors: [
      [182, 255, 60],
      [94, 242, 255],
    ],
  },
  {
    title: "Ship & Support",
    order: "Phase 3",
    des: "CI runs lint and tests before deploy. Migrations, monitoring and a rollback path go live with the feature, not after it.",
    containerClassName: "bg-sky-900 rounded-3xl overflow-hidden",
    colors: [[94, 242, 255]],
  },
];

const Approach = () => {
  return (
    <section className="w-full py-20">
      <h2 className="heading">
        My <span className="text-neon">approach</span>
      </h2>
      <div className="my-20 flex flex-col lg:flex-row items-center justify-center w-full gap-4">
        {cards.map((card) => (
          <Card
            key={card.title}
            title={card.title}
            icon={<AceternityIcon order={card.order} />}
            des={card.des}
          >
            <CanvasRevealEffect
              animationSpeed={3}
              containerClassName={card.containerClassName}
              colors={card.colors as number[][] | undefined}
              dotSize={2}
            />
          </Card>
        ))}
      </div>
    </section>
  );
};

const Card = ({
  title,
  icon,
  children,
  des,
}: {
  title: string;
  icon: React.ReactNode;
  children?: React.ReactNode;
  des: string;
}) => {
  const [hovered, setHovered] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="border border-black/[0.2] group/canvas-card flex items-center justify-center dark:border-white/[0.2] max-w-sm w-full mx-auto p-4 relative lg:h-[35rem] rounded-3xl"
      style={{
        background: "linear-gradient(90deg, #080b08 0%, #10200c 100%)",
      }}
    >
      <Icon className="absolute h-10 w-10 -top-3 -left-3 dark:text-white text-black opacity-30" />
      <Icon className="absolute h-10 w-10 -bottom-3 -left-3 dark:text-white text-black opacity-30" />
      <Icon className="absolute h-10 w-10 -top-3 -right-3 dark:text-white text-black opacity-30" />
      <Icon className="absolute h-10 w-10 -bottom-3 -right-3 dark:text-white text-black opacity-30" />

      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-full w-full absolute inset-0"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-20 px-10">
        <div className="text-center group-hover/canvas-card:-translate-y-4 absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] group-hover/canvas-card:opacity-0 transition duration-200 min-w-40 mx-auto flex items-center justify-center">
          {icon}
        </div>
        <h3 className="dark:text-white text-center text-3xl opacity-0 group-hover/canvas-card:opacity-100 relative z-10 mt-4 font-bold group-hover/canvas-card:-translate-y-2 transition duration-200">
          {title}
        </h3>
        <p className="text-sm opacity-0 group-hover/canvas-card:opacity-100 relative z-10 mt-4 group-hover/canvas-card:text-white text-center group-hover/canvas-card:-translate-y-2 transition duration-200 text-white-100">
          {des}
        </p>
      </div>
    </div>
  );
};

const AceternityIcon = ({ order }: { order: string }) => {
  return (
    <button className="relative inline-flex overflow-hidden rounded-full p-[1px]">
      <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#b6ff3c_0%,#5ef2ff_50%,#b6ff3c_100%)]" />
      <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-slate-950 px-5 py-2 text-neon backdrop-blur-3xl font-bold text-2xl">
        {order}
      </span>
    </button>
  );
};

export const Icon = ({ className, ...rest }: any) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth="1.5"
    stroke="currentColor"
    className={className}
    {...rest}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
  </svg>
);

export default Approach;
