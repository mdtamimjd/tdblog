import Image from 'next/image';
import Link from 'next/link';
import React from 'react'

import { Metadata } from "next";

type Props = {
  params: { slug: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const {slug} = await params;
  const res = await fetch(`${process.env.PUBLIC_URL}/api/post/${slug}`, {
    cache: "no-store",
  });
  const data = await res.json();
  const post = data?.post;
  // console.log(post)

  if (!post) {
    return {
      title: "Post Not Found",
      description: "This post does not exist",
    };
  }

  return {
    title: post.title,
    description: post.info?.slice(0, 150),
    keywords: [post.title, "blog", "nextjs"],

    openGraph: {
      title: post.title,
      description: post.info?.slice(0, 150),
      images:`${post.image}`,
    },

    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.info?.slice(0, 150),
      images:`${post.image}`,
    },
  };
}

export default async function page({params}:{params:{slug:string}}) {
  const {slug} = await params;
  const req = await fetch(`${process.env.PUBLIC_URL}/api/post/${slug}`)
  const res = await req.json()
  const post = res?.post;
  const ct = new Date(post?.createdAt);
  const dt = new Date(post?.updatedAt);
  const createTime = (ct.toLocaleString("en-US", { timeZone: "Asia/Dhaka" }));
  const updateTime = (dt.toLocaleString("en-US", { timeZone: "Asia/Dhaka" }));
  return (
    <div className='mx-auto w-full p-5 lg:max-w-5xl mt-20 dark:text-slate-50'>
      { res.ok && (
        <div className='bg-slate-100 dark:bg-slate-900 shadow p-5 rounded-md'>
          <div className='flex justify-between py-5'>
            <p>Publish: <b>{createTime}</b></p>
            <p>Update: <b>{updateTime}</b></p>
          </div>
          <h1 className='text-2xl mb-5 md:text-4xl'>** {post.title}</h1>
          <div className='flex justify-center items-center'>
          <Image src={post.image} alt={post.title} width={500} height={300} loading='eager' className='w-full mb-3 rounded-md' />
          </div>
          <pre>{post.info}</pre>
        </div>
      )}
    </div>
  )
}
