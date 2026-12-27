"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Bricolage_Grotesque } from "next/font/google";

const font = Bricolage_Grotesque({ subsets: ["latin"] });

const themes: Record<string, string> = {
    yellow: "bg-[#ffd84d]",
    pink: "bg-[#ffb3c7]",
    sky: "bg-[#bfe6ff]",
    green: "bg-[#a8f0d1]"
};

export default function Note() {

    const session = useSession();
    const router = useRouter();
    const { id } = useParams<{ id: string }>();

    const [note, setNote] = useState({ title: "", description: "", color: "", userMail: "" });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const getNote = async () => {
        try {
            const response = await fetch(`/api/notes/${id}`);
            if (!response.ok) {
                toast.error("Failed to get note");
                return;
            }
            const result = await response.json();
            const data = result.note || result.data || result;
            setNote({
                title: data.title || "",
                description: data.description || "",
                color: data.color || "yellow",
                userMail: data.userMail || session.data?.user?.email || ""
            });
        } catch (error) {
            console.log(error);
            toast.error("Something went wrong!");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (session.status === "unauthenticated") router.replace("/login");
        if (session.status === "authenticated" && id) getNote();
    }, [session.status, id]);

    if (session.status === "unauthenticated") return null;

    if (session.status === "loading" || loading) {
        return (
            <p className={`${font.className} min-h-screen flex items-center justify-center bg-[#2447d8] text-xl text-white`}>
                Loading...
            </p>
        );
    }

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!note.title.trim() || !note.description.trim()) {
            toast.error("Add a title and description");
            return;
        }

        setSaving(true);
        try {
            const response = await fetch(`/api/notes/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(note)
            });
            const result = await response.json();

            if (response.status === 200) {
                toast.success("Note updated!");
                router.push("/notes");
                return;
            }
            toast.error(result.message || "Updating note failed!");
        } catch (error) {
            console.log(error);
            toast.error("Something went wrong!");
        }
        setSaving(false);
    };

    const theme = themes[note.color] || themes.yellow;
    const others = Object.keys(themes).filter((name) => themes[name] !== theme);

    return (
        <main className={`${font.className} min-h-screen overflow-hidden bg-[#2447d8] px-6 py-10`}>
            <div className="mx-auto max-w-xl">

                <Link href="/notes" className="font-semibold text-white hover:underline">
                    Back to notes
                </Link>

                <h1 className="mt-6 text-5xl font-extrabold text-white">Edit note</h1>

                <div className="mt-8 flex gap-4" role="group" aria-label="Note color">
                    {Object.entries(themes).map(([name, bg]) => (
                        <button
                            key={name}
                            type="button"
                            aria-label={name}
                            aria-pressed={note.color === name}
                            onClick={() => setNote({ ...note, color: name })}
                            className={`${bg} h-11 w-11 rounded-full transition hover:scale-110 ${note.color === name ? "scale-110 ring-4 ring-white" : ""}`}
                        />
                    ))}
                </div>

                <div className="relative mt-10">
                    <div aria-hidden="true" className={`${themes[others[0]]} absolute inset-0 -rotate-3 rounded-sm`} />
                    <div aria-hidden="true" className={`${themes[others[1]]} absolute inset-0 rotate-3 rounded-sm`} />

                    <form onSubmit={handleSubmit} className={`${theme} relative rounded-sm p-8 text-[#14206b] shadow-2xl transition-colors duration-300`}>
                        <div aria-hidden="true" className="absolute -top-4 left-1/2 h-9 w-36 -translate-x-1/2 -rotate-2 bg-white/60 shadow" />

                        <input
                            aria-label="Title"
                            placeholder="Title"
                            value={note.title}
                            onChange={(e) => setNote({ ...note, title: e.target.value })}
                            className="mt-2 w-full border-b-4 border-[#14206b]/30 bg-transparent pb-2 text-3xl font-bold outline-none focus:border-[#14206b]"
                        />

                        <textarea
                            aria-label="Description"
                            placeholder="Start writing here..."
                            rows={8}
                            value={note.description}
                            onChange={(e) => setNote({ ...note, description: e.target.value })}
                            className="mt-4 w-full resize-none bg-transparent bg-[linear-gradient(transparent_31px,rgba(20,32,107,0.2)_31px)] bg-[length:100%_32px] bg-local text-lg leading-8 outline-none"
                        />

                        <div className="mt-6 flex items-center justify-between gap-4">
                            <span className="text-sm">{note.description.length} characters</span>
                            <button
                                disabled={saving}
                                className="rounded-full bg-[#2447d8] px-8 py-3 text-lg font-bold text-white shadow-[0_5px_0_#14206b] hover:translate-y-1 hover:shadow-[0_1px_0_#14206b] disabled:opacity-60"
                            >
                                {saving ? "Saving..." : "Update note"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </main>
    );
}