import { tokenVerify } from "@/action";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req:NextRequest) {
    try {
        const token = await req.cookies.get("token")?.value;
        if(!token && token?.split(".").length !== 3){
            return NextResponse.json({ok:false,message:"Token not found"})
        }
        try {
            const verifyToken = await tokenVerify(token)
            return NextResponse.json({ok:true,user:verifyToken})
        } catch (error) {
            return NextResponse.json({ok:false,message:"Token not verified"})
        }
    } catch (error:any) {
        return NextResponse.json({ok:false,message:error.message},{status:500})
    }
}