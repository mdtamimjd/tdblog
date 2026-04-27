import { tokenVerify } from "@/action";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req:NextRequest) {
    try {
        const token = await req.cookies.get("token")?.value;
        if(!token && token?.split(".").length !== 3){
            return NextResponse.json({ok:false,message:"Token not found"},{status:404})
        }
        const verifyToken = await tokenVerify(token)
        if(!verifyToken){
            return NextResponse.json({ok:false,message:"Token not verified"},{status:404})
        }
        return NextResponse.json({ok:true,user:verifyToken})
    } catch (error:any) {
        return NextResponse.json({ok:false,message:error.message},{status:500})
    }
}