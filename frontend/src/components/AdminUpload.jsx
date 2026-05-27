import { useParams } from "react-router";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";

import {
  UploadCloud,
  CheckCircle2,
  AlertCircle,
  Video,
  FileVideo,
  Loader2,
  Sparkles,
} from "lucide-react";

import axiosClient from "../utils/axiosClient";

function AdminUpload() {
  const { problemId } = useParams();

  const [uploading, setUploading] = useState(false);

  const [uploadProgress, setUploadProgress] = useState(0);

  const [uploadedVideo, setUploadedVideo] = useState(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
    setError,
    clearErrors,
  } = useForm();

  const selectedFile = watch("videoFile")?.[0];


  const onSubmit = async (data) => {
    const file = data.videoFile[0];

    setUploading(true);

    setUploadProgress(0);

    clearErrors();

    try {

      const signatureResponse = await axiosClient.get(
        `/video/create/${problemId}`,
      );

      const {
        signature,
        timestamp,
        public_id,
        api_key,
        cloud_name,
        upload_url,
      } = signatureResponse.data;


      const formData = new FormData();

      formData.append("file", file);

      formData.append("signature", signature);

      formData.append("timestamp", timestamp);

      formData.append("public_id", public_id);

      formData.append("api_key", api_key);


      const uploadResponse = await axios.post(upload_url, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },

        onUploadProgress: (progressEvent) => {
          const progress = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total,
          );

          setUploadProgress(progress);
        },
      });

      const cloudinaryResult = uploadResponse.data;


      const metadataResponse = await axiosClient.post("/video/save", {
        problemId: problemId,

        cloudinaryPublicId: cloudinaryResult.public_id,

        secureUrl: cloudinaryResult.secure_url,

        duration: cloudinaryResult.duration,
      });

      setUploadedVideo(metadataResponse.data.videoSolution);

      reset();
    } catch (err) {
      console.error("Upload error:", err);

      setError("root", {
        type: "manual",

        message:
          err.response?.data?.message || "Upload failed. Please try again.",
      });
    } finally {
      setUploading(false);

      setUploadProgress(0);
    }
  };

  // Format file size

  const formatFileSize = (bytes) => {
    if (bytes === 0) return "0 Bytes";

    const k = 1024;

    const sizes = ["Bytes", "KB", "MB", "GB"];

    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  // Format duration

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);

    const secs = Math.floor(seconds % 60);

    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-white flex items-center justify-center px-4 py-10">
      {/* BACKGROUND */}

      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[-120px] right-[-100px] w-[400px] h-[400px] bg-cyan-500/20 blur-3xl rounded-full"></div>

        <div className="absolute bottom-[-120px] left-[-100px] w-[400px] h-[400px] bg-indigo-500/20 blur-3xl rounded-full"></div>
      </div>

      {/* CARD */}

      <div className="relative z-10 w-full max-w-2xl rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-2xl shadow-2xl overflow-hidden">
        {/* HEADER */}

        <div className="border-b border-white/10 p-8">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <Video size={30} />
            </div>

            <div>
              <h1 className="text-3xl font-black">Upload Editorial Video</h1>

              <p className="text-zinc-400 mt-1">
                Upload premium problem explanation videos
              </p>
            </div>
          </div>
        </div>

        {/* FORM */}

        <form onSubmit={handleSubmit(onSubmit)} className="p-8 space-y-6">
          {/* FILE INPUT */}

          <div className="space-y-3">
            <label className="text-sm text-zinc-400 font-medium">
              Choose Video File
            </label>

            <label
              className={`group relative flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-3xl transition-all duration-300 cursor-pointer overflow-hidden ${
                errors.videoFile
                  ? "border-red-500/50 bg-red-500/5"
                  : "border-white/10 hover:border-cyan-500/50 hover:bg-cyan-500/5"
              }`}
            >
              <input
                type="file"
                accept="video/*"
                {...register("videoFile", {
                  required: "Please select a video file",

                  validate: {
                    isVideo: (files) => {
                      if (!files || !files[0])
                        return "Please select a video file";

                      const file = files[0];

                      return (
                        file.type.startsWith("video/") ||
                        "Please select a valid video file"
                      );
                    },

                    fileSize: (files) => {
                      if (!files || !files[0]) return true;

                      const file = files[0];

                      const maxSize = 100 * 1024 * 1024;

                      return (
                        file.size <= maxSize ||
                        "File size must be less than 100MB"
                      );
                    },
                  },
                })}
                className="hidden"
                disabled={uploading}
              />

              {/* CONTENT */}

              <div className="flex flex-col items-center justify-center text-center px-6">
                <div className="w-20 h-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  {uploading ? (
                    <Loader2 size={40} className="animate-spin text-cyan-400" />
                  ) : (
                    <UploadCloud size={40} className="text-cyan-400" />
                  )}
                </div>

                <h3 className="text-xl font-bold mb-2">
                  {selectedFile ? "Video Selected" : "Drag & Drop Video"}
                </h3>

                <p className="text-zinc-400 text-sm">
                  MP4, MOV, AVI up to 100MB
                </p>
              </div>
            </label>

            {/* ERROR */}

            {errors.videoFile && (
              <div className="flex items-center gap-2 text-red-400 text-sm">
                <AlertCircle size={16} />

                {errors.videoFile.message}
              </div>
            )}
          </div>

          {/* FILE INFO */}

          {selectedFile && (
            <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-5">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-cyan-500/10 flex items-center justify-center">
                  <FileVideo className="text-cyan-400" size={28} />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold truncate">
                    {selectedFile.name}
                  </h3>

                  <p className="text-sm text-zinc-400 mt-1">
                    {formatFileSize(selectedFile.size)}
                  </p>
                </div>

                <Sparkles className="text-cyan-400" />
              </div>
            </div>
          )}

          {/* PROGRESS */}

          {uploading && (
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-zinc-300">Uploading Video...</span>

                <span className="text-cyan-400 font-semibold">
                  {uploadProgress}%
                </span>
              </div>

              <div className="w-full h-3 rounded-full bg-white/5 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500 transition-all duration-300"
                  style={{
                    width: `${uploadProgress}%`,
                  }}
                ></div>
              </div>
            </div>
          )}

          {/* ERROR */}

          {errors.root && (
            <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-4 flex items-center gap-3 text-red-400">
              <AlertCircle size={20} />

              <span>{errors.root.message}</span>
            </div>
          )}

          {/* SUCCESS */}

          {uploadedVideo && (
            <div className="rounded-2xl border border-green-500/20 bg-green-500/10 p-5">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
                  <CheckCircle2 className="text-green-400" size={26} />
                </div>

                <div>
                  <h3 className="font-bold text-green-400">
                    Upload Successful
                  </h3>

                  <p className="text-sm text-zinc-300 mt-2">
                    Duration: {formatDuration(uploadedVideo.duration)}
                  </p>

                  <p className="text-sm text-zinc-400 mt-1">
                    Uploaded:{" "}
                    {new Date(uploadedVideo.uploadedAt).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* BUTTON */}

          <button
            type="submit"
            disabled={uploading}
            className={`w-full h-14 rounded-2xl font-semibold text-lg transition-all duration-300 ${
              uploading
                ? "bg-white/10 text-zinc-400 cursor-not-allowed"
                : "bg-gradient-to-r from-cyan-500 to-indigo-500 text-white hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-cyan-500/20 hover:cursor-pointer"
            }`}
          >
            {uploading ? "Uploading Video..." : "Upload Video"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AdminUpload;
