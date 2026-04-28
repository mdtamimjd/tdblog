"use client";

import Image from "next/image";
import { redirect } from "next/navigation";
import { useRef, useState } from "react";

export default function CreatePostForm() {
  const [title, setTitle] = useState("");
  const [info, setInfo] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [status, setStatus] = useState<"public" | "private">("public");
  const [loading, setLoading] = useState(false);
  const refFile = useRef<HTMLInputElement>(null)

  const handlerImage = () => {
    refFile.current?.click();
  }
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    return;

  };
  const handlerFormSubmit = async () => {
    if (!image) return alert("Image required");

    setLoading(true);

    const formData = new FormData();
    formData.append("title", title);
    formData.append("info", info);
    formData.append("status", status); // 🔥 user selected
    formData.append("image", image);
    console.log(image)
    const res = await fetch("/api/post", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    if (data.ok) {
      setLoading(false);
      return redirect("/")
    }
    alert(data.message)
  }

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
        <option value="public" className="dark:text-black">Public</option>
        <option value="private" className="dark:text-black">Private</option>
      </select>

      <input
        type="file"
        accept="image/*"
        ref={refFile}
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) setImage(file);
        }}
      />

      <div className="flex justify-between items-center">
        <button
          type="button"
          onClick={handlerImage}
          className="bg-orange-500 text-white py-2 px-5 rounded"
        >
          Select Image
        </button>

        <button
          onClick={handlerFormSubmit}
          disabled={loading}
          className="bg-blue-500 text-white px-5 py-2 rounded"
        >
          {loading ? "Creating..." : "Create Post"}
        </button>
      </div>

      {image && (
        <Image
          src={URL.createObjectURL(image)}
          alt="preview"
          width={500}
          height={300}
          className="w-full h-auto rounded-md"
        />
      )}
      {
        image && <Image src={URL.createObjectURL(image)} className="w-full rounded-md h-auto" alt={"image"} width={500} height={300} />
      }
    </form>
  );
}