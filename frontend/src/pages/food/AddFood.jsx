import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { BASE_URL } from "../../config";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function FoodItemForm() {
  const [form, setForm] = useState({
    name: "",
    description: "",
  });
  const [videoFile, setVideoFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fileInputRef = useRef(null);
const navigate = useNavigate()
  useEffect(() => {
    if (!videoFile) {
      setPreview(null);
      return;
    }
    const url = URL.createObjectURL(videoFile);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [videoFile]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  }

  function handleFile(e) {
    setError("");
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    // basic client side check
    if (!f.type.startsWith("video/")) {
      setError("Please upload a valid video file.");
      return;
    }
    // optional size check (50MB)
    if (f.size > 50 * 1024 * 1024) {
      setError("Video too large (max 50MB).");
      return;
    }
    setVideoFile(f);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!form.name.trim()) {
      setError("Food name is required.");
      return;
    }
    if (!form.description.trim()) {
      setError("Description is required.");
      return;
    }
    if (!videoFile) {
      setError("Please upload a cooking video.");
      return;
    }

    const fd = new FormData();
    fd.append("name", form.name);
    fd.append("description", form.description);
    fd.append("video", videoFile);

    try {
      setUploading(true);
      setProgress(0);

      const res = await axios.post(`${BASE_URL}/food/`, fd, {
        withCredentials: true,
        onUploadProgress: (evt) => {
          if (evt.total) {
            setProgress(Math.round((evt.loaded * 100) / evt.total));
          }
        },
      });
      
      if (res && res.data) {
        toast.success(res.data.message)
        setSuccess("Food item added successfully.");
        setForm({ name: "", description: "" });
        setTimeout(()=>navigate("/"),2000)
        setVideoFile(null);
        if (fileInputRef.current) fileInputRef.current.value = "";
      }
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Upload failed. Try again."
      );
    } finally {
      setUploading(false);
      setTimeout(() => setProgress(0), 800);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="px-6 py-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">
                Add Food Item
              </h2>
              <p className="text-gray-600">
                Share your delicious creation with the community
              </p>
            </div>

            <form
              className="mt-8 space-y-6"
              noValidate
              onSubmit={handleSubmit}
            >
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Food Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g., Spaghetti Carbonara"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent transition bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="description"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows="4"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Describe your recipe, ingredients, and cooking process..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent transition bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="video"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Cooking Video
                </label>

                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg">
                  <div className="space-y-1 text-center w-full">
                    <div className="mx-auto h-40 w-full max-w-xs rounded-lg bg-gray-100 flex items-center justify-center overflow-hidden">
                      {preview ? (
                        <video
                          src={preview}
                          className="w-full h-full object-cover"
                          muted
                          controls
                        />
                      ) : (
                        <div className="text-gray-400">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="mx-auto h-12 w-12"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                            />
                          </svg>
                          <p className="mt-2 text-sm">No video selected</p>
                          <p className="mt-1 text-xs text-gray-500">
                            MP4, AVI up to 50MB
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="flex text-sm text-gray-600 justify-center">
                      <label
                        htmlFor="video"
                        className="relative cursor-pointer bg-white rounded-md font-medium text-purple-600 hover:text-purple-500 px-3 py-2 border border-gray-200"
                      >
                        Upload a video
                        <input
                          id="video"
                          name="video"
                          ref={fileInputRef}
                          type="file"
                          accept="video/*"
                          className="sr-only"
                          onChange={handleFile}
                        />
                      </label>
                      <p className="pl-2 self-center">or drag and drop</p>
                    </div>

                    {videoFile && (
                      <div className="text-xs text-gray-500">
                        Selected: {videoFile.name} •{" "}
                        {(videoFile.size / (1024 * 1024)).toFixed(2)} MB
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {error && (
                <div className="text-sm text-red-600">{error}</div>
              )}
              {success && (
                <div className="text-sm text-green-600">{success}</div>
              )}

              {uploading && (
                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full bg-purple-600"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              )}

              <div className="flex items-center">
                <button
                  type="submit"
                  disabled={uploading}
                  className="w-full cursor-pointer py-3 px-4 rounded-lg text-white font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition bg-purple-600 hover:bg-purple-700 disabled:opacity-60"
                >
                  {uploading ? "Uploading..." : "Add Food Item"}
                </button>
              </div>

              <div className="text-center text-xs text-gray-500">
                By adding a food item, you agree to our Terms of Service and
                Privacy Policy.
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}