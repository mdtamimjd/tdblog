import HomePostCard from "@/components/HomePostCard";
import { cookies } from "next/headers";
import Image from "next/image";

export default async function Home() {
  const cookieStore = cookies()
  const token = (await cookieStore).get("token")?.value;
  const req = await fetch(`${process.env.PUBLIC_URL}/api/post`,{
    cache:"no-cache",
    headers:{
      cookie: `token=${token}`
    }
  });
  const res = await req.json();
  return (
    <div className="w-full p-5 lg:max-w-4xl mx-auto space-y-4 mt-20">
      {
        res.posts.map((e:any,i:number)=>(
          <HomePostCard key={i} isAdmin={res.isAdmin} post={e}/>
        ))
      }
    </div>
  );
}
