import BlogPageCard from '@/components/BlogPageCard'
import { cookies } from 'next/headers';
import React from 'react'

export default async function page() {
  const cookieStore = cookies()
  const token = (await cookieStore).get("token")?.value;
  const req = await fetch(`${process.env.PUBLIC_URL}/api/post`,{
    headers: {
      cookie: `token=${token}`
    }
  });
  const res = await req.json()
  return (
    <div className='mt-20 w-full p-5 grid grid-cols-1 md:grid-cols-2 gap-5 lg:max-w-5xl mx-auto'>
      {
        res.posts.map((e:any,i:number)=>(
          <BlogPageCard key={i} post={e}/>
        ))
      }
    </div>
  )
}
