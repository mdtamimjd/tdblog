"use client";

import { redirect } from "next/navigation";
import { useState } from "react";

export default function CreatePostForm() {
  const [title, setTitle] = useState("");
  const [info, setInfo] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [status, setStatus] = useState<"public" | "private">("public");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!image) return alert("Image required");

    setLoading(true);

    const formData = new FormData();
    formData.append("title", title);
    formData.append("info", info);
    formData.append("status", status); // 🔥 user selected
    formData.append("image", image);

    const res = await fetch("/api/post", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    if(data.ok){
      setLoading(false);
      return redirect("/")
    }
    alert(data.message)
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-xl mx-auto space-y-4 p-5 shadow rounded-lg mt-20"
    >
      {/* Title */}
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full border p-2 rounded"
      />

      {/* Info */}
      <textarea
        placeholder="Info"
        value={info}
        onChange={(e) => setInfo(e.target.value)}
        className="w-full border p-2 rounded h-32"
      />

      {/* Status Select */}
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value as "public" | "private")}
        className="w-full border p-2 rounded"
      >
        <option value="public">Public</option>
        <option value="private">Private</option>
      </select>

      {/* Image */}
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setImage(e.target.files?.[0] || null)}
      />

      {/* Submit */}
      <button
        disabled={loading}
        className="bg-blue-500 text-white px-5 py-2 rounded"
      >
        {loading ? "Creating..." : "Create Post"}
      </button>
    </form>
  );
}