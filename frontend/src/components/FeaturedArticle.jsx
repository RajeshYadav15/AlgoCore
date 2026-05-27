import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { NavLink } from "react-router-dom";

function FeaturedArticle({ article }) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 40,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.7,
      }}
      viewport={{
        once: true,
      }}
      whileHover={{
        scale: 1.01,
      }}
      className="group relative overflow-hidden rounded-[42px] border border-white/10 bg-white/[0.03] backdrop-blur-3xl"
    >
      {/* BACKGROUND */}

      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-700">
        {/* MAIN GRADIENT */}

        <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 via-blue-500/10 to-cyan-500/15"></div>

        {/* TOP GLOW */}

        <div className="absolute -top-24 -right-24 w-[320px] h-[320px] rounded-full bg-violet-500/20 blur-3xl"></div>

        {/* BOTTOM GLOW */}

        <div className="absolute -bottom-24 -left-24 w-[320px] h-[320px] rounded-full bg-cyan-500/20 blur-3xl"></div>

        {/* SHINE */}

        <div className="absolute top-0 -left-[120%] w-[70%] h-full rotate-12 bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:left-[150%] transition-all duration-1000"></div>
      </div>

      <div className="relative z-10 grid lg:grid-cols-2 gap-10 items-center p-10 lg:p-14">
        {/* LEFT */}

        <div>
          {/* BADGE */}

          <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full border border-cyan-500/20 bg-cyan-500/10 backdrop-blur-xl">
            <Sparkles size={16} className="text-cyan-300" />

            <span className="text-cyan-300 text-sm tracking-[2px] uppercase font-semibold">
              Featured Article
            </span>
          </div>

          {/* TITLE */}

          <h1 className="mt-8 text-5xl md:text-6xl font-black leading-[1] tracking-[-3px]">
            <span className="text-white">{article.title}</span>
          </h1>

          {/* DESCRIPTION */}

          <p className="mt-8 text-zinc-400 text-[17px] leading-[2] max-w-2xl">
            {article.description}
          </p>

          {/* TAGS */}

          <div className="flex flex-wrap gap-4 mt-10">
            {article.tags.map((tag, index) => (
              <div
                key={index}
                className="px-5 py-3 rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 text-sm backdrop-blur-xl"
              >
                #{tag}
              </div>
            ))}
          </div>

          {/* AUTHOR */}

          <div className="flex items-center gap-5 mt-12">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-500 flex items-center justify-center text-2xl font-black shadow-[0_0_40px_rgba(59,130,246,0.35)]">
              {article.author.charAt(0)}
            </div>

            <div>
              <h3 className="text-white font-bold text-lg">{article.author}</h3>

              <p className="text-zinc-500 text-sm mt-1">AlgoCore Editorial</p>
            </div>
          </div>

          {/* BUTTONS */}

          <div className="flex flex-wrap gap-5 mt-12">
            <NavLink
              to={`/articles/${article.slug}`}
              className="group/button relative overflow-hidden px-9 py-5 rounded-[24px] bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-500 font-semibold shadow-[0_0_50px_rgba(59,130,246,0.35)] hover:scale-105 transition-all duration-500"
            >
              <span className="relative z-10 flex items-center gap-3">
                Read Article
                <ArrowRight
                  size={20}
                  className="group-hover/button:translate-x-1 transition-all"
                />
              </span>
            </NavLink>

            <button className="px-9 py-5 rounded-[24px] border border-white/10 bg-white/[0.03] backdrop-blur-2xl hover:bg-white/[0.06] transition-all duration-500">
              Explore More
            </button>
          </div>
        </div>

        {/* RIGHT */}

        <div className="relative">
          {/* GLOW */}

          <div className="absolute inset-0 bg-violet-500/20 blur-3xl rounded-full"></div>

          {/* IMAGE CARD */}

          <motion.div
            whileHover={{
              rotate: -1,
              scale: 1.02,
            }}
            transition={{
              duration: 0.4,
            }}
            className="relative overflow-hidden rounded-[36px] border border-white/10 bg-black"
          >
            {/* IMAGE */}

            <img
              src={article.image}
              alt={article.title}
              className="w-full h-[580px] object-cover group-hover:scale-105 transition-all duration-700"
            />

            {/* OVERLAY */}

            <div className="absolute inset-0 bg-gradient-to-t from-[#04060F] via-[#04060F]/20 to-transparent"></div>

            {/* FLOATING CARD */}

            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
              className="absolute bottom-8 left-8 right-8 rounded-[28px] border border-white/10 bg-black/40 backdrop-blur-2xl p-6"
            >
              {/* TOP */}

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-zinc-500 text-sm uppercase tracking-[2px]">
                    Trending Topic
                  </p>

                  <h3 className="mt-2 text-2xl font-black text-white">
                    Developer Insights
                  </h3>
                </div>

                <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-violet-500 to-cyan-500 flex items-center justify-center text-2xl shadow-[0_0_35px_rgba(59,130,246,0.35)]">
                  💡
                </div>
              </div>

              {/* STATS */}

              <div className="grid grid-cols-3 gap-4 mt-7">
                <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-4">
                  <h4 className="text-2xl font-black text-white">15K+</h4>

                  <p className="text-zinc-500 text-sm mt-1">Readers</p>
                </div>

                <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-4">
                  <h4 className="text-2xl font-black text-white">98%</h4>

                  <p className="text-zinc-500 text-sm mt-1">Positive</p>
                </div>

                <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-4">
                  <h4 className="text-2xl font-black text-white">12m</h4>

                  <p className="text-zinc-500 text-sm mt-1">Read</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export default FeaturedArticle;
