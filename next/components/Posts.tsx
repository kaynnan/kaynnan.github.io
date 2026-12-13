"use client";

import { FaLocationArrow } from "react-icons/fa6";

import { posts } from "@/data/posts";
import { useI18n } from "./LanguageProvider";
import { PinContainer } from "./ui/Pin";

const Posts = () => {
  const { t } = useI18n();
  const words = t.posts.heading.split(" ");

  return (
    <section id="posts" className="py-20">
      <h2 className="heading">
        {words.slice(0, -2).join(" ")}{" "}
        <span className="text-neon">{words.slice(-2).join(" ")}</span>
      </h2>
      <div className="flex flex-wrap items-center justify-center p-4 gap-16 mt-10">
        {posts.map((post) => (
          <div
            className="lg:min-h-[28rem] h-[24rem] flex items-center justify-center sm:w-96 w-[80vw]"
            key={post.id}
          >
            <PinContainer title={post.title} href={post.url}>
              <div className="relative flex items-center justify-center sm:w-96 w-[80vw] overflow-hidden h-[20vh] lg:h-[26vh] mb-6">
                <div className="relative w-full h-full overflow-hidden lg:rounded-3xl bg-black-100">
                  <img src="/bg.png" alt="bgimg" />
                </div>
                <img
                  src="/integramais.jpeg"
                  alt="IntegraMais dashboard"
                  className="z-10 absolute inset-0 h-full w-full object-cover"
                />
              </div>

              <p className="text-sm text-white-100">{post.date}</p>
              <h3 className="font-bold lg:text-2xl md:text-xl text-base line-clamp-2">
                {post.title}
              </h3>
              <p className="lg:text-lg lg:font-normal font-light text-sm line-clamp-3 text-white-100 my-2">
                {post.excerpt}
              </p>

              <div className="flex items-center justify-between mt-6 mb-3">
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs border border-white/20 rounded-full px-3 py-1 text-white-100"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center z-10 shrink-0"
                >
                  <p className="flex lg:text-xl md:text-xs text-sm text-neon">{t.posts.cta}</p>
                  <FaLocationArrow className="ms-3" color="#d4af37" />
                </a>
              </div>
            </PinContainer>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Posts;
