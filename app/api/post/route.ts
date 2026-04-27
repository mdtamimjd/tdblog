import { generateSlug, tokenVerify } from "@/action";
import cloudinary from "@/config/cloudinary";
import dbconnect from "@/config/db";
import Post from "@/models/Post";
import { UploadApiResponse } from "cloudinary";
import { NextRequest, NextResponse } from "next/server";

// get all post by admin or public post
export async function GET(req: NextRequest) {
    try {
        await dbconnect()
        const token = req.cookies.get("token")?.value;
        if (token && token.split(".").length === 3) {
            try {
                await tokenVerify(token);
                const allPosts = await Post.find().lean()
                return NextResponse.json({ ok: true, posts: allPosts, isAdmin: true })
            } catch (error) {
                const publicPost = await Post.find({ status: "public" }).lean()
                return NextResponse.json({ ok: true, isAdmin: false, posts: publicPost })
            }
        }
        const publicPost = await Post.find({ status: "public" }).lean()
        return NextResponse.json({ ok: true, isAdmin: false, posts: publicPost })
    } catch (error: any) {
        return NextResponse.json({ ok: false, message: `Server error : ${error.message}` }, { status: 500 })
    }
}

// post create by admin
export async function POST(req: NextRequest) {
    try {
        const token = req.cookies.get("token")?.value;
        if (!token) {
            return NextResponse.json({ ok: false, message: "Admin not Unauthorized" }, { status: 401 })
        }
        const tokenCheck = await tokenVerify(token);
        if (!tokenCheck) {
            return NextResponse.json({ ok: false, message: "Admin not Unauthorized token" }, { status: 401 })
        }
        const formData = await req.formData()
        const title = formData.get("title") as string;
        const info = formData?.get("info") as string;
        const status = formData?.get("status") as string;
        const image = formData.get("image") as File;
        console.log(image.name)
        if (!title || !image.name) {
            return NextResponse.json({ ok: false, message: "Title and image required!" }, { status: 404 })
        }
        const slug = generateSlug(title)

        const buffer = Buffer.from(await image.arrayBuffer())
        const upload_image = await new Promise<UploadApiResponse>((resolve, reject) => {
            cloudinary.uploader.upload_stream(
                { folder: "tdblog" },
                (error, result) => {
                    if (error) reject(error);
                    else resolve(result as UploadApiResponse)
                }
            ).end(buffer)
        })
        await dbconnect()
        const postAdd = await Post.create({ title,slug, info, status, image: upload_image.secure_url, image_id: upload_image.public_id })
        return NextResponse.json({ ok: true, post: postAdd })
    } catch (error: any) {
        return NextResponse.json({ ok: false, message: `Server error : ${error}` }, { status: 500 })
    }
}
