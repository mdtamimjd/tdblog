"use client";

import { redirect } from "next/navigation";
import { useEffect, useState } from "react";

export default function EditPage({params}:{params:{id:string}}) {
  const [title, setTitle] = useState("");
  const [info, setInfo] = useState("");
  const [status, setStatus] = useState<"public" | "private">("public");
  const [loading, setLoading] = useState(false);

  useEffect(()=>{
    const fc = async ()=>{
        const {id} = await params;
        const req = await fetch(`/api/post/${id}`)
        const res = await req.json()
        if(res.ok){
            const post = res.post;
            setTitle(post.title)
            setInfo(post.info)
            setStatus(post.status)
        }
    }
    fc()
  },[])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const {id} = await params;

    setLoading(true);

    const formData = new FormData();
    formData.append("title", title);
    formData.append("info", info);
    formData.append("status", status); // 🔥 user selected

    const res = await fetch(`/api/post/${id}`, {
      method: "PUT",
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