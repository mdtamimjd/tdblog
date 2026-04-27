"use client"
import Image from 'next/image'
import Link from 'next/link'
import { redirect, useRouter } from 'next/navigation';
import React from 'react'

interface postType {
    _id: string;
    title: string;
    info: string;
    image: string;
    iamge_id: string;
    createdAt: string;
    status: string;
    slug:string;
}

interface cardProps {
    post: postType;
    isAdmin: boolean;
}

export default function HomePostCard({ post, isAdmin }: cardProps) {
    const navigation = useRouter()
    const deleteHandler = async (id: string) => {
        const req = await fetch(`/api/post/${id}`, { method: "DELETE" })
        const res = await req.json()
        if (res.ok) {
            navigation.push("/")
        }
    }
    const handlerBlogLink = (slug:string)=>{
        return navigation.push(`/blog/${slug}`)
    }
    return (
        <div className='px-3 py-5 shadow space-y-5 rounded-lg'>
            <div className='w-full min-h-56 sm:min-h-60 lg:min-h-80 relative'>
                <Image sizes='2' loading='eager' src={post.image} alt={post.title} fill className='rounded-lg object-cover' />
                <span className='text-gray-300 font-semibold'>{post.createdAt}</span>
            </div>
            <div>
                <p>Status: <b>{post.status}</b></p>

                <h1 onClick={()=>handlerBlogLink(post.slug)} className='hover:underline hover:text-blue-500 cursor-pointer text-2xl md:text-4xl'>{post.title}</h1>
            </div>
            {/* if browser cookies varid then show edit delete button */}
            {
                isAdmin && <div className='flex justify-between items-center'>
                    <Link href={`/edit/${post._id}`} className='text-white bg-blue-500 py-2 px-5 rounded-md'>Edit</Link>
                    <button onClick={() => deleteHandler(post._id)} className='text-black bg-red-500 py-2 px-5 rounded-md'>Delete</button>
                </div>
            }
        </div>
    )
}
