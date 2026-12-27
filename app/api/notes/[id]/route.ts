import { connectDB } from "@/lib/mongodb";
import notes from "@/models/noteModel";
import { getToken } from "next-auth/jwt";
import { isValidObjectId } from "mongoose";
import { NextResponse, NextRequest } from "next/server";

type Context = { params: Promise<{ id: string }> };

// login cheytha user-nte note maathram match aakunna filter
async function getFilter(req: NextRequest, { params }: Context) {
    const token = await getToken({ req, secret: process.env.NEXTJS_JWTSECRET });
    const { id } = await params;
    if (!token?.email || !isValidObjectId(id)) return null;
    return { _id: id, userMail: token.email };
}

const notFound = () =>
    NextResponse.json({ message: "Note not found!!" }, { status: 404 });

const serverError = (err: unknown) => {
    console.log("Notes Error:", err);
    return NextResponse.json({ message: "Something went wrong!" }, { status: 500 });
};

// View one note
export async function GET(req: NextRequest, context: Context) {
    try {
        const filter = await getFilter(req, context);
        if (!filter) return notFound();

        await connectDB();
        const note = await notes.findOne(filter);
        return note ? NextResponse.json({ note }) : notFound();
    } catch (err) {
        return serverError(err);
    }
}

// Update note
export async function PUT(req: NextRequest, context: Context) {
    try {
        const filter = await getFilter(req, context);
        if (!filter) return notFound();

        const { title, description, color } = await req.json();

        await connectDB();
        const note = await notes.findOneAndUpdate(
            filter,
            { title, description, color },
            { new: true, runValidators: true }
        );
        return note ? NextResponse.json({ note }) : notFound();
    } catch (err) {
        return serverError(err);
    }
}

// Delete note
export async function DELETE(req: NextRequest, context: Context) {
    try {
        const filter = await getFilter(req, context);
        if (!filter) return notFound();

        await connectDB();
        const note = await notes.findOneAndDelete(filter);
        return note
            ? NextResponse.json({ message: "Note deleted successfully" })
            : notFound();
    } catch (err) {
        return serverError(err);
    }
}