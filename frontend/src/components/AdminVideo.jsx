import { useEffect, useState } from "react";
import { NavLink } from "react-router";

import {
  Video,
  Upload,
  Trash2,
  AlertCircle,
  Loader2,
  Sparkles,
  Code2,
} from "lucide-react";

import axiosClient from "../utils/axiosClient";

const AdminVideo = () => {
  const [problems, setProblems] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProblems();
  }, []);

  const fetchProblems = async () => {
    try {
      setLoading(true);

      const { data } = await axiosClient.get("/problem/getAllProblem");

      setProblems(data);
    } catch (err) {
      setError("Failed to fetch problems");

      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this video?")) return;

    try {
      await axiosClient.delete(`/video/delete/${id}`);

      setProblems(problems.filter((problem) => problem._id !== id));
    } catch (err) {
      setError(err);

      console.log(err);
    }
  };

  /*LOADING*/

  if (loading) {
    return (
      <div className="min-h-screen bg-[#09090B] flex items-center justify-center">
        <div className="flex flex-col items-center gap-5">
          <Loader2 className="w-14 h-14 animate-spin text-cyan-400" />

          <p className="text-zinc-400 text-lg">Loading Problems...</p>
        </div>
      </div>
    );
  }

  /*ERROR */

  if (error) {
    return (
      <div className="min-h-screen bg-[#09090B] flex items-center justify-center p-6">
        <div className="max-w-md w-full rounded-3xl border border-red-500/20 bg-red-500/10 p-8 backdrop-blur-2xl">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 rounded-2xl bg-red-500/20 flex items-center justify-center">
              <AlertCircle className="text-red-400" />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-red-400">
                Something Went Wrong
              </h2>

              <p className="text-zinc-400 text-sm mt-1">
                Unable to fetch problems
              </p>
            </div>
          </div>

          <p className="text-zinc-300">
            {error.response?.data?.error || error}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#09090B] text-white relative overflow-hidden">
      {/* BACKGROUND */}

      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[-120px] right-[-100px] w-[450px] h-[450px] bg-cyan-500/10 blur-3xl rounded-full"></div>

        <div className="absolute bottom-[-120px] left-[-100px] w-[450px] h-[450px] bg-indigo-500/10 blur-3xl rounded-full"></div>
      </div>

      {/* CONTENT */}

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-10">
        {/* HEADER */}

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-4 mb-3">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                <Video size={30} />
              </div>

              <div>
                <h1 className="text-4xl font-black">Video Management</h1>

                <p className="text-zinc-400 mt-1">
                  Upload and manage editorial videos
                </p>
              </div>
            </div>
          </div>

          {/* STATS */}

          <div className="flex items-center gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-4 backdrop-blur-xl">
              <p className="text-zinc-400 text-sm">Total Problems</p>

              <h3 className="text-3xl font-bold mt-1">{problems.length}</h3>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-4 backdrop-blur-xl">
              <p className="text-zinc-400 text-sm">Active Videos</p>

              <h3 className="text-3xl font-bold mt-1 text-cyan-400">
                {problems.filter((p) => p.secureUrl).length}
              </h3>
            </div>
          </div>
        </div>

        {/* TABLE */}

        <div className="rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-2xl overflow-hidden shadow-2xl">
          {/* TABLE HEADER */}

          <div className="grid grid-cols-12 gap-4 px-6 py-5 border-b border-white/10 bg-black/20 text-sm font-semibold text-zinc-400">
            <div className="col-span-1">#</div>

            <div className="col-span-4">Problem</div>

            <div className="col-span-2">Difficulty</div>

            <div className="col-span-2">Tags</div>

            <div className="col-span-3 text-right">Actions</div>
          </div>

          {/* ROWS */}

          <div className="divide-y divide-white/5">
            {problems.map((problem, index) => (
              <div
                key={problem._id}
                className="grid grid-cols-12 gap-4 px-6 py-5 items-center hover:bg-white/[0.03] transition-all duration-300"
              >
                {/* INDEX */}

                <div className="col-span-1 text-zinc-500 font-medium">
                  {index + 1}
                </div>

                {/* TITLE */}

                <div className="col-span-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                      <Code2 className="text-cyan-400" />
                    </div>

                    <div>
                      <h3 className="font-semibold text-lg">{problem.title}</h3>

                      <p className="text-zinc-500 text-sm mt-1">
                        Problem ID: {problem._id}
                      </p>
                    </div>
                  </div>
                </div>

                {/* DIFFICULTY */}

                <div className="col-span-2">
                  <span
                    className={`px-4 py-2 rounded-full text-sm font-medium border ${
                      problem.difficulty === "Easy"
                        ? "border-green-500/20 bg-green-500/10 text-green-400"
                        : problem.difficulty === "Medium"
                          ? "border-yellow-500/20 bg-yellow-500/10 text-yellow-400"
                          : "border-red-500/20 bg-red-500/10 text-red-400"
                    }`}
                  >
                    {problem.difficulty}
                  </span>
                </div>

                {/* TAG */}

                <div className="col-span-2">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.04] text-zinc-300 text-sm">
                    <Sparkles size={14} className="text-cyan-400" />

                    {problem.tags}
                  </div>
                </div>

                {/* ACTIONS */}

                <div className="col-span-3 flex items-center justify-end gap-3">
                  <NavLink
                    to={`/admin/upload/${problem._id}`}
                    className="h-11 px-5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 text-white font-medium flex items-center gap-2 hover:scale-105 transition-all duration-300 shadow-lg shadow-cyan-500/20 hover:cursor-pointer"
                  >
                    <Upload size={18} />
                    Upload
                  </NavLink>

                  <button
                    onClick={() => handleDelete(problem._id)}
                    className="h-11 px-5 rounded-xl border border-red-500/20 bg-red-500/10 text-red-400 flex items-center gap-2 hover:bg-red-500/20 transition-all duration-300 hover:cursor-pointer"
                  >
                    <Trash2 size={18} />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminVideo;
