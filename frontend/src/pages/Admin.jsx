import React from "react";
import { Plus, Edit, Trash2, Video, ArrowRight, Sparkles } from "lucide-react";

import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

import { useSelector } from "react-redux";

function Admin() {
  const { user } = useSelector((state) => state.auth);

  const adminOptions = [
    {
      id: "create",
      title: "Create Problem",
      subtitle: "Add new coding challenges",
      icon: Plus,
      gradient: "from-emerald-500 to-green-500",
      route: "/admin/create",
    },

    {
      id: "update",
      title: "Update Problem",
      subtitle: "Modify existing problems",
      icon: Edit,
      gradient: "from-yellow-500 to-orange-500",
      route: "/admin/update",
    },

    {
      id: "delete",
      title: "Delete Problem",
      subtitle: "Remove unwanted problems",
      icon: Trash2,
      gradient: "from-red-500 to-pink-500",
      route: "/admin/delete",
    },

    {
      id: "video",
      title: "Manage Videos",
      subtitle: "Upload editorial videos",
      icon: Video,
      gradient: "from-cyan-500 to-blue-500",
      route: "/admin/video",
    },
  ];

  return (
    <div className="h-screen overflow-hidden bg-[#07070A] text-white relative flex items-center">
      {/* BACKGROUND */}

      <div className="absolute inset-0">
        <div className="absolute top-[-150px] left-[-120px] w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-3xl"></div>

        <div className="absolute bottom-[-150px] right-[-120px] w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-3xl"></div>

        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "45px 45px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-6">
        {/* HERO */}

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.5,
          }}
          className="mb-10"
        >
          {/* BADGE */}

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 text-cyan-300 text-sm mb-6">
            <Sparkles size={15} />
            Admin Workspace
          </div>

          {/* GREETING */}

          <h1 className="text-4xl md:text-6xl font-black leading-tight">
            Hey{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {user?.firstName || user?.name || "Admin"}
            </span>
          </h1>

          <p className="mt-4 text-zinc-400 text-base max-w-2xl leading-relaxed">
            Manage coding problems, videos and platform content from one clean
            dashboard.
          </p>
        </motion.div>

        {/* DASHBOARD */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {adminOptions.map((option, index) => {
            const Icon = option.icon;

            return (
              <motion.div
                key={option.id}
                initial={{
                  opacity: 0,
                  y: 25,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.1,
                }}
              >
                <NavLink to={option.route} className="group block">
                  <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03] backdrop-blur-2xl p-6 hover:-translate-y-2 transition-all duration-500 h-[210px]">
                    {/* TOP BORDER */}

                    <div
                      className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${option.gradient}`}
                    ></div>

                    {/* BG LIGHT */}

                    <div
                      className={`absolute top-[-80px] right-[-80px] w-44 h-44 rounded-full blur-3xl opacity-10 bg-gradient-to-r ${option.gradient}`}
                    ></div>

                    <div className="relative z-10 flex flex-col justify-between h-full">
                      {/* TOP */}

                      <div>
                        <div
                          className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${option.gradient} flex items-center justify-center`}
                        >
                          <Icon size={26} className="text-white" />
                        </div>

                        <h2 className="mt-5 text-2xl font-bold">
                          {option.title}
                        </h2>

                        <p className="mt-2 text-sm text-zinc-400">
                          {option.subtitle}
                        </p>
                      </div>

                      {/* BUTTON */}

                      <div className="flex items-center gap-2 text-sm text-zinc-300">
                        Open Panel
                        <ArrowRight
                          size={18}
                          className="group-hover:translate-x-1 transition-all duration-300"
                        />
                      </div>
                    </div>
                  </div>
                </NavLink>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Admin;
