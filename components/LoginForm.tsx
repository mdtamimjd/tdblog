"use client"

import { useAuthStore } from "@/action/userStore"
import { redirect } from "next/navigation"
import React, { useState } from "react"

export default function LoginForm() {
    const {setAdmin} = useAuthStore()
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")
    const [message,setMessage] = useState<string | null>(null)
    const handlerSubmit =async (e:React.FormEvent)=>{
        e.preventDefault()
        if(email.length < 1 || password.length < 0){
            return setMessage("All fired is required")
        }
        // call api
        const req = await fetch("/api/auth",{
            method:"POST",
            body: JSON.stringify({email,password}),
        })
        const res = await req.json()
        if(!res.ok){
            return setMessage(res.message)
        }
        setAdmin(res.ok)
        redirect("/")
    }
  return (
    <div className='w-full p-5 mx-auto min-h-screen flex justify-center items-center'>
        <form onSubmit={handlerSubmit} className="p-5 rounded-lg shadow flex flex-col gap-3 md:min-w-lg">
            <h1 className="text-center font-bold text-3xl capitalize">Admin can login</h1>
            <input type="email" onChange={e=>setEmail(e.target.value)} placeholder='Enter admin email' className='p-2 rounded-lg text-lg outline-1 focus:outline-violet-500' />
            <input type="password" onChange={e=>setPassword(e.target.value)} placeholder='Enter admin password' className='p-2 rounded-lg text-lg outline-1 focus:outline-violet-500' />
            {
                message && <p className="text-red-400">*{message}</p>
            }
            <input type="submit" value="Login" className="p-2 hover:text-white rounded-lg text-lg font-semibold bg-violet-400 hover:bg-violet-500 transition-all duration-150 ease-in" />
        </form>
    </div>
  )
}
