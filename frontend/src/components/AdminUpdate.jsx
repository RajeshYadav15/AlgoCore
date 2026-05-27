import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import {
  Loader2,
  Pencil,
  Code2,
  Database,
  Save,
  ArrowLeft,
} from "lucide-react";

import axiosClient from "../utils/axiosClient";

const AdminUpdate = () => {
  const [problems, setProblems] = useState([]);

  const [loading, setLoading] = useState(true);

  const [selectedProblem, setSelectedProblem] = useState(null);

  const [updating, setUpdating] = useState(false);

  const { register, handleSubmit, reset } = useForm();


  useEffect(() => {
    fetchProblems();
  }, []);

  const fetchProblems = async () => {
    try {
      const { data } = await axiosClient.get("/problem/getAllProblem");

      setProblems(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };


  const openUpdate = async (problemId) => {
    try {
      const { data } = await axiosClient.get(
        `/problem/problemById/${problemId}`,
      );

      setSelectedProblem(data);

      reset({
        title: data.title,

        description: data.description,

        difficulty: data.difficulty,

        tags: data.tags,

        referenceSolution: data.referenceSolution || [],

        startCode: data.startCode || [],

        visibleTestCases: data.visibleTestCases || [],

        hiddenTestCases: data.hiddenTestCases || [],
      });
    } catch (error) {
      console.log(error);
    }
  };


  const onSubmit = async (formData) => {
    try {
      setUpdating(true);

      await axiosClient.patch(`/problem/update/${selectedProblem._id}`, {
        ...selectedProblem,
        ...formData,
      });

      alert("Problem updated successfully");

      setSelectedProblem(null);

      fetchProblems();
    } catch (error) {
      console.log(error);

      alert("Failed to update problem");
    } finally {
      setUpdating(false);
    }
  };


  if (loading) {
    return (
      <div className="min-h-screen bg-[#09090B] flex items-center justify-center">
        <Loader2 className="w-14 h-14 animate-spin text-cyan-400" />
      </div>
    );
  }


  if (selectedProblem) {
    return (
      <div className="min-h-screen bg-[#09090B] text-white relative overflow-hidden">
        {/* BACKGROUND */}

        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-[-120px] right-[-100px] w-[450px] h-[450px] bg-cyan-500/10 blur-3xl rounded-full"></div>

          <div className="absolute bottom-[-120px] left-[-100px] w-[450px] h-[450px] bg-indigo-500/10 blur-3xl rounded-full"></div>
        </div>

        {/* CONTENT */}

        <div className="relative z-10 max-w-4xl mx-auto px-6 py-10">
          {/* BACK BUTTON */}

          <button
            onClick={() => setSelectedProblem(null)}
            className="mb-8 h-11 px-5 rounded-xl bg-white/[0.05] border border-white/10 flex items-center gap-2 hover:bg-white/[0.08] transition-all"
          >
            <ArrowLeft size={18} />
            Back
          </button>

          {/* HEADER */}

          <div className="flex items-center gap-5 mb-10">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-r from-cyan-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <Code2 size={40} />
            </div>

            <div>
              <h1 className="text-5xl font-black">Update Problem</h1>

              <p className="text-zinc-400 mt-2 text-lg">
                Modify coding problem
              </p>
            </div>
          </div>

          {/* FORM */}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-2xl p-8">
              <div className="space-y-6">
                {/* TITLE */}

                <div>
                  <label className="block mb-3 text-zinc-300 font-medium">
                    Problem Title
                  </label>

                  <input
                    {...register("title")}
                    className="w-full h-14 rounded-2xl bg-white/[0.04] border border-white/10 px-5 outline-none focus:border-cyan-500"
                  />
                </div>

                {/* DESCRIPTION */}

                <div>
                  <label className="block mb-3 text-zinc-300 font-medium">
                    Description
                  </label>

                  <textarea
                    {...register("description")}
                    rows={8}
                    className="w-full rounded-2xl bg-white/[0.04] border border-white/10 px-5 py-4 resize-none outline-none focus:border-cyan-500"
                  />
                </div>

                {/* DIFFICULTY */}

                <div>
                  <label className="block mb-3 text-zinc-300 font-medium">
                    Difficulty
                  </label>

                  <select
                    {...register("difficulty")}
                    className="w-full h-14 rounded-2xl bg-white/[0.04] border border-white/10 px-5 outline-none focus:border-cyan-500"
                  >
                    <option value="easy">Easy</option>

                    <option value="medium">Medium</option>

                    <option value="hard">Hard</option>
                  </select>
                </div>

                {/* TAG */}

                <div>
                  <label className="block mb-3 text-zinc-300 font-medium">
                    Tag
                  </label>

                  <select
                    {...register("tags")}
                    className="w-full h-14 rounded-2xl bg-white/[0.04] border border-white/10 px-5 outline-none focus:border-cyan-500"
                  >
                    <option value="array">Array</option>

                    <option value="linkedList">Linked List</option>

                    <option value="graph">Graph</option>

                    <option value="dp">DP</option>
                  </select>
                </div>
              </div>
            </div>

            {/* BUTTON */}

            <button
              type="submit"
              disabled={updating}
              className="w-full h-16 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-500 text-white text-lg font-bold hover:scale-[1.01] transition-all duration-300 shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-3 hover:cursor-pointer"
            >
              {updating ? (
                <>
                  <Loader2 className="animate-spin" />
                  Updating...
                </>
              ) : (
                <>
                  <Save />
                  Update Problem
                </>
              )}
            </button>
          </form>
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

        <div className="flex items-center gap-4 mb-10">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-500 flex items-center justify-center">
            <Pencil size={30} />
          </div>

          <div>
            <h1 className="text-4xl font-black">Update Problems</h1>

            <p className="text-zinc-400 mt-1">Edit existing coding problems</p>
          </div>
        </div>

        {/* TABLE */}

        <div className="rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-2xl overflow-hidden">
          {/* HEADER */}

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
                <div className="col-span-1 text-zinc-500">{index + 1}</div>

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

                <div className="col-span-2">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.04] text-zinc-300 text-sm">
                    <Database size={14} className="text-cyan-400" />

                    {problem.tags}
                  </div>
                </div>

                <div className="col-span-3 flex justify-end">
                  <button
                    onClick={() => openUpdate(problem._id)}
                    className="h-11 px-5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 text-white flex items-center gap-2 hover:scale-105 transition-all duration-300"
                  >
                    <Pencil size={18} />
                    Update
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

export default AdminUpdate;
