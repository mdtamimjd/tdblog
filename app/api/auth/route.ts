import { tokenSign } from "@/action";
import { NextRequest, NextResponse } from "next/server";

// login
export async function POST(req: NextRequest) {
    try {
        const body = await req.json()
        const { email, password } = body;
        const dbEmail = process.env.ADMIN_EMAIL as string;
        const dbPassword = process.env.ADMIN_PASSWORD as string;
        if (email !== dbEmail || password !== dbPassword) {
            return NextResponse.json({ ok: false, message: "Admin not valid!" }, { status: 400 })
        }
        const token = await tokenSign(email)
        const res = NextResponse.json({ ok: true, email })
        res.cookies.set("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite:"lax",
            path: "/"
        })
        return res;
    } catch (error: any) {
        return NextResponse.json({ ok: false, message: `Server error : ${error.message}` }, { status: 500 })
    }
}

// logout
export async function GET(req: NextRequest) {
    try {
        const res = NextResponse.json({ ok: true })
        res.cookies.set("token", "", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            path: "/"
        })
        return res;
    } catch (error:any) {
        return NextResponse.json({ ok: false, message: `Server error : ${error.message}` }, { status: 500 })

    }
}
