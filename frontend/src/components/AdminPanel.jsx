import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router";

import {
  Plus,
  Trash2,
  Sparkles,
  Code2,
  FileCode2,
  Database,
  CheckCircle2,
} from "lucide-react";

import axiosClient from "../utils/axiosClient";


const problemSchema = z.object({
  title: z.string().min(1, "Title is required"),

  description: z.string().min(1, "Description is required"),

  difficulty: z.enum(["easy", "medium", "hard"]),

  tags: z.enum(["array", "linkedList", "graph", "dp"]),

  visibleTestCases: z
    .array(
      z.object({
        input: z.string().min(1, "Input is required"),

        output: z.string().min(1, "Output is required"),

        explanation: z.string().min(1, "Explanation is required"),
      }),
    )
    .min(1, "At least one visible test case required"),

  hiddenTestCases: z
    .array(
      z.object({
        input: z.string().min(1, "Input is required"),

        output: z.string().min(1, "Output is required"),
      }),
    )
    .min(1, "At least one hidden test case required"),

  startCode: z
    .array(
      z.object({
        language: z.enum(["C++", "Java", "JavaScript"]),

        initialCode: z.string().min(1, "Initial code is required"),
      }),
    )
    .length(3, "All three languages required"),

  referenceSolution: z
    .array(
      z.object({
        language: z.enum(["C++", "Java", "JavaScript"]),

        completeCode: z.string().min(1, "Complete code is required"),
      }),
    )
    .length(3, "All three languages required"),
});


function AdminPanel() {
  const navigate = useNavigate();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(problemSchema),

    defaultValues: {
      visibleTestCases: [
        {
          input: "",
          output: "",
          explanation: "",
        },
      ],

      hiddenTestCases: [
        {
          input: "",
          output: "",
        },
      ],

      startCode: [
        {
          language: "C++",
          initialCode: "",
        },

        {
          language: "Java",
          initialCode: "",
        },

        {
          language: "JavaScript",
          initialCode: "",
        },
      ],

      referenceSolution: [
        {
          language: "C++",
          completeCode: "",
        },

        {
          language: "Java",
          completeCode: "",
        },

        {
          language: "JavaScript",
          completeCode: "",
        },
      ],
    },
  });

  const {
    fields: visibleFields,

    append: appendVisible,

    remove: removeVisible,
  } = useFieldArray({
    control,

    name: "visibleTestCases",
  });

  const {
    fields: hiddenFields,

    append: appendHidden,

    remove: removeHidden,
  } = useFieldArray({
    control,

    name: "hiddenTestCases",
  });

  const onSubmit = async (data) => {
    try {
      await axiosClient.post("/problem/create", data);

      alert("Problem created successfully!");

      navigate("/");
    } catch (error) {
      alert(`Error: ${error.response?.data?.message || error.message}`);
    }
  };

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

        <div className="flex items-center gap-5 mb-10">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-r from-cyan-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <Code2 size={40} />
          </div>

          <div>
            <h1 className="text-5xl font-black">Create Problem</h1>

            <p className="text-zinc-400 mt-2 text-lg">
              Build coding challenges with editorial solutions
            </p>
          </div>
        </div>

        {/* FORM */}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* BASIC INFO */}

          <div className="rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-2xl p-8">
            <div className="flex items-center gap-3 mb-8">
              <Sparkles className="text-cyan-400" />

              <h2 className="text-2xl font-bold">Basic Information</h2>
            </div>

            <div className="space-y-6">
              {/* TITLE */}

              <div>
                <label className="block mb-3 text-zinc-300 font-medium">
                  Problem Title
                </label>

                <input
                  {...register("title")}
                  placeholder="Enter problem title"
                  className="w-full h-14 rounded-2xl bg-white/[0.04] border border-white/10 px-5 outline-none focus:border-cyan-500 transition-all"
                />

                {errors.title && (
                  <p className="text-red-400 text-sm mt-2">
                    {errors.title.message}
                  </p>
                )}
              </div>

              {/* DESCRIPTION */}

              <div>
                <label className="block mb-3 text-zinc-300 font-medium">
                  Problem Description
                </label>

                <textarea
                  {...register("description")}
                  rows={8}
                  placeholder="Write detailed problem description..."
                  className="w-full rounded-2xl bg-white/[0.04] border border-white/10 px-5 py-4 outline-none focus:border-cyan-500 transition-all resize-none"
                />

                {errors.description && (
                  <p className="text-red-400 text-sm mt-2">
                    {errors.description.message}
                  </p>
                )}
              </div>

              {/* DIFFICULTY + TAG */}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
          </div>

          {/* TEST CASES */}

          <div className="rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-2xl p-8">
            <div className="flex items-center gap-3 mb-8">
              <Database className="text-cyan-400" />

              <h2 className="text-2xl font-bold">Test Cases</h2>
            </div>

            {/* VISIBLE */}

            <div className="mb-10">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold">Visible Test Cases</h3>

                <button
                  type="button"
                  onClick={() =>
                    appendVisible({
                      input: "",
                      output: "",
                      explanation: "",
                    })
                  }
                  className="h-11 px-5 rounded-xl bg-cyan-500 text-white flex items-center gap-2 hover:scale-105 transition-all"
                >
                  <Plus size={18} />
                  Add Case
                </button>
              </div>

              <div className="space-y-5">
                {visibleFields.map((field, index) => (
                  <div
                    key={field.id}
                    className="rounded-2xl border border-white/10 bg-black/20 p-5"
                  >
                    <div className="flex justify-end mb-4">
                      <button
                        type="button"
                        onClick={() => removeVisible(index)}
                        className="w-10 h-10 rounded-xl bg-red-500/10 text-red-400 flex items-center justify-center"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    <div className="space-y-4">
                      <input
                        {...register(`visibleTestCases.${index}.input`)}
                        placeholder="Input"
                        className="w-full h-14 rounded-xl bg-white/[0.04] border border-white/10 px-4"
                      />

                      <input
                        {...register(`visibleTestCases.${index}.output`)}
                        placeholder="Output"
                        className="w-full h-14 rounded-xl bg-white/[0.04] border border-white/10 px-4"
                      />

                      <textarea
                        {...register(`visibleTestCases.${index}.explanation`)}
                        rows={4}
                        placeholder="Explanation"
                        className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3 resize-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* HIDDEN */}

            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold">Hidden Test Cases</h3>

                <button
                  type="button"
                  onClick={() =>
                    appendHidden({
                      input: "",
                      output: "",
                    })
                  }
                  className="h-11 px-5 rounded-xl bg-indigo-500 text-white flex items-center gap-2 hover:scale-105 transition-all"
                >
                  <Plus size={18} />
                  Add Hidden
                </button>
              </div>

              <div className="space-y-5">
                {hiddenFields.map((field, index) => (
                  <div
                    key={field.id}
                    className="rounded-2xl border border-white/10 bg-black/20 p-5"
                  >
                    <div className="flex justify-end mb-4">
                      <button
                        type="button"
                        onClick={() => removeHidden(index)}
                        className="w-10 h-10 rounded-xl bg-red-500/10 text-red-400 flex items-center justify-center"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    <div className="space-y-4">
                      <input
                        {...register(`hiddenTestCases.${index}.input`)}
                        placeholder="Input"
                        className="w-full h-14 rounded-xl bg-white/[0.04] border border-white/10 px-4"
                      />

                      <input
                        {...register(`hiddenTestCases.${index}.output`)}
                        placeholder="Output"
                        className="w-full h-14 rounded-xl bg-white/[0.04] border border-white/10 px-4"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CODE SECTION */}

          <div className="rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-2xl p-8">
            <div className="flex items-center gap-3 mb-8">
              <FileCode2 className="text-cyan-400" />

              <h2 className="text-2xl font-bold">Code Templates & Solutions</h2>
            </div>

            <div className="space-y-10">
              {[0, 1, 2].map((index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-white/10 bg-black/20 p-6"
                >
                  <h3 className="text-2xl font-bold mb-6">
                    {index === 0 ? "C++" : index === 1 ? "Java" : "JavaScript"}
                  </h3>

                  <div className="space-y-6">
                    <div>
                      <label className="block mb-3 text-zinc-300">
                        Initial Code
                      </label>

                      <textarea
                        {...register(`startCode.${index}.initialCode`)}
                        rows={8}
                        className="w-full rounded-2xl bg-[#0D1117] border border-white/10 p-5 font-mono text-sm resize-none outline-none focus:border-cyan-500"
                      />
                    </div>

                    <div>
                      <label className="block mb-3 text-zinc-300">
                        Reference Solution
                      </label>

                      <textarea
                        {...register(`referenceSolution.${index}.completeCode`)}
                        rows={10}
                        className="w-full rounded-2xl bg-[#0D1117] border border-white/10 p-5 font-mono text-sm resize-none outline-none focus:border-cyan-500"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SUBMIT */}

          <button
            type="submit"
            className="w-full h-16 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-500 text-white text-lg font-bold hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-3 hover:cursor-pointer"
          >
            <CheckCircle2 />
            Create Problem
          </button>
        </form>
      </div>
    </div>
  );
}

export default AdminPanel;
