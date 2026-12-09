"use client";

import React from "react";

import { companies } from "@/data";

const Clients = () => {
  return (
    <section className="py-20">
      <h2 className="heading">
        Technologies I <span className="text-neon">work with</span>
      </h2>

      <div className="flex flex-wrap items-center justify-center gap-4 md:gap-16 max-lg:mt-10 mt-10">
        {companies.map((company) => (
          <div key={company.id} className="flex md:max-w-60 max-w-32 gap-2">
            <img src={company.img} alt="technology" className="md:w-32 w-24" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Clients;
