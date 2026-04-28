"use client"
import Image from 'next/image'
import Link from 'next/link'
import { redirect, useRouter } from 'next/navigation';

interface postType {
    _id: string;
    title: string;
    info: string;
    image: string;
    iamge_id: string;
    createdAt: string;
    status: string;
    slug: string;
}

interface cardProps {
    post: postType;
}

export default function BlogPageCard({ post }: cardProps) {
    const navigation = useRouter()
    const handlerBlogLink = (slug: string) => {
        return navigation.push(`/blog/${slug}`)
    }
    const cd = new Date(post.createdAt)
    const date = cd.toLocaleDateString("en-gb",{
        timeZone:"Asia/Dhaka"
    })
    return (
        <div className='px-3 py-5 shadow space-y-5 rounded-lg shadow-slate-500'>
            <div className='w-full min-h-56 sm:min-h-60 lg:min-h-80 relative'>
                <Image sizes='2' loading='eager' src={post.image} alt={post.title} fill className='rounded-lg object-cover' />
            </div>
            <div>
                <div className='flex justify-between items-center'>
                    <p>Status: <b>{post.status}</b></p>
                    <span className='text-gray-300 font-semibold bg-red-700 px-2 rounded'>{date}</span>
                </div>

                <h1 onClick={() => handlerBlogLink(post.slug)} className='line-clamp-2 hover:underline hover:text-blue-500 cursor-pointer text-2xl md:text-4xl'>{post.title}</h1>
            </div>
        </div>
    )
}
