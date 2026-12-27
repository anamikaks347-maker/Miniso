import { connectDB } from "@/lib/mongodb";
import notes from "@/models/noteModel";
import { getToken } from "next-auth/jwt";
import { NextResponse, NextRequest } from "next/server";

// login cheytha user-nte email
async function getUserMail(req: NextRequest) {
    const token = await getToken({ req, secret: process.env.NEXTJS_JWTSECRET });
    return token?.email;
}

export async function GET(req: NextRequest) {
    try {
        const userMail = await getUserMail(req);
        if (!userMail) {
            return NextResponse.json({ message: "Please login" }, { status: 401 });
        }

        await connectDB();
        const allNotes = await notes.find({ userMail }).sort({ createdAt: -1 });

        return NextResponse.json({ notes: allNotes });
    } catch (err) {
        console.log("GET Notes Error:", err);
        return NextResponse.json({ message: "Something went wrong!" }, { status: 500 });
    }
}

export async function POST(req: NextRequest) {
    try {
        const userMail = await getUserMail(req);
        if (!userMail) {
            return NextResponse.json({ message: "Please login" }, { status: 401 });
        }

        const { title, description, color } = await req.json();
        if (!title?.trim() || !description?.trim() || !color) {
            return NextResponse.json({ message: "All fields are required" }, { status: 400 });
        }

        await connectDB();
        const note = await notes.create({ title, description, color, userMail });

        return NextResponse.json({ note }, { status: 201 });
    } catch (err) {
        console.log("POST Notes Error:", err);
        return NextResponse.json({ message: "Something went wrong!" }, { status: 500 });
    }
}