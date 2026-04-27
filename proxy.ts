// middleware.ts
import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { tokenVerify } from "./action";

export async function proxy(req: NextRequest) {
    const token = req.cookies.get("token")?.value;


    // 🔒 যদি protected route হয়
    if (req.nextUrl.pathname.startsWith("/create")) {
        if (!token) {
            return NextResponse.redirect(new URL("/login", req.url));
        }

        try {
            await tokenVerify(token)

            return NextResponse.next(); // ✅ allow
        } catch (error:any) {
            return NextResponse.redirect(new URL("/login", req.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/create/:path*"],
};