import { tokenVerify } from "@/action";
import cloudinary from "@/config/cloudinary";
import Post from "@/models/Post";
import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";
// single post by admin or public
export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        // admin can access private post
        if (mongoose.Types.ObjectId.isValid(id)) {
            const post = await Post.findById(id).lean()
            console.log("SHow",id,post)
            if (!post) {
                return NextResponse.json({ ok: false, message: "Post not found" }, { status: 404 })
            }
            return NextResponse.json({ ok: true, post })
        }
        const post = await Post.findOne({ slug: id }).lean()
        if (!post) {
            return NextResponse.json({ ok: false, message: "Post not found" }, { status: 404 })
        }
        return NextResponse.json({ ok: true, post })
    } catch (error: any) {
        return NextResponse.json({ ok: false, message: `Server error : ${error.message}` }, { status: 500 })
    }
}

// post edit by admin
export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json({ ok: false, message: "Post id not valid" }, { status: 404 })
        }
        const token = req.cookies.get("token")?.value;
        if (!token) {
            return NextResponse.json({ ok: false, message: "Admin not Unauthorized" }, { status: 401 })
        }
        await tokenVerify(token);

        // data
        const formData = await req.formData()
        const title = formData.get("title") as string;
        const info = formData?.get("info") as string;
        const status = formData?.get("status") as string;
        if (!title || !info || !status) {
            return NextResponse.json({ ok: false, message: "All field is required!" }, { status: 404 })
        }

        const updatePost = await Post.findByIdAndUpdate(id, { title, info, status }, { new: true })
        if (!updatePost) {
            return NextResponse.json({ ok: false, message: "Post not found" }, { status: 404 })
        }
        return NextResponse.json({ ok: true, post: updatePost })
    } catch (error: any) {
        return NextResponse.json({ ok: false, message: `Server error : ${error.message}` }, { status: 500 })
    }
}

// post delete by admin
export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json({ ok: false, message: "Post id not valid" }, { status: 404 })
        }
        const token = req.cookies.get("token")?.value;
        if (!token) {
            return NextResponse.json({ ok: false, message: "Admin not Unauthorized" }, { status: 401 })
        }
        const tokenCheck = await tokenVerify(token);
        if (!tokenCheck) {
            return NextResponse.json({ ok: false, message: "Admin not Unauthorized token! you can't delete" }, { status: 401 })
        }
        const postDelete = await Post.findByIdAndDelete(id)
        if (!postDelete) {
            return NextResponse.json({ ok: false, message: "Post not found" }, { status: 404 })
        }
        await cloudinary.uploader.destroy(postDelete.image_id)
        return NextResponse.json({ ok: true, post: postDelete })
    } catch (error: any) {
        return NextResponse.json({ ok: false, message: `Server error : ${error.message}` }, { status: 500 })
    }
}
