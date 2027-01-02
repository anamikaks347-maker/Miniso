"use client"

import Link from "next/link"
import { useSession, signOut } from "next-auth/react"
import { useRouter } from "next/navigation"
import { FaPowerOff, FaTrash, FaEdit, FaPlus } from "react-icons/fa"
import { useEffect, useState } from "react"
import toast from "react-hot-toast"
import { Bricolage_Grotesque } from "next/font/google"

const font = Bricolage_Grotesque({ subsets: ["latin"] })

const themeColors: Record<string, string> = {
    pink: "bg-[#ffb3c7]",
    yellow: "bg-[#ffd84d]",
    sky: "bg-[#bfe6ff]",
    green: "bg-[#a8f0d1]"
}

export default function Notes() {

    const session = useSession()
    const router = useRouter()

    const [notes, setNotes] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    const getNotes = async () => {
        try {
            const userMail = session.data?.user?.email
            if (!userMail) return

            const response = await fetch(`/api/notes?userMail=${encodeURIComponent(userMail)}`)

            if (response.ok) {
                const result = await response.json()
                setNotes(Array.isArray(result) ? result : result.notes || result.data || [])
            } else {
                toast.error("Failed to fetch notes")
            }
        } catch (error) {
            console.log(error)
            toast.error("Something went wrong!")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        if (session.status === "unauthenticated") router.replace("/login")
        if (session.status === "authenticated") getNotes()
    }, [session.status])

    const handleDelete = async (id: string) => {
        if (!window.confirm("Are you sure you want to delete this note?")) return

        try {
            const response = await fetch(`/api/notes/${id}`, { method: "DELETE" })

            if (response.ok) {
                setNotes(prev => prev.filter(note => note._id !== id))
                toast.success("Note deleted successfully!")
            } else {
                toast.error("Failed to delete note!")
            }
        } catch (error) {
            console.log(error)
            toast.error("Something went wrong!")
        }
    }

    if (session.status === "loading" || loading) {
        return (
            <p className={`${font.className} min-h-screen flex items-center justify-center bg-[#2447d8] text-xl text-white`}>
                Loading notes...
            </p>
        )
    }

    return (
        <main className={`${font.className} min-h-screen bg-[#2447d8] px-5 py-8 md:px-16`}>
            <div className="mx-auto max-w-6xl">

                <header className="flex items-center justify-between gap-4 text-white">
                    <span className="text-3xl font-extrabold"> PinPad.</span>
                    <div className="flex items-center gap-4">
                        <span className="font-semibold">{session.data?.user?.name}</span>
                        <button
                            onClick={() => signOut({ callbackUrl: "/login" })}
                            title="Logout"
                            aria-label="Logout"
                            className="rounded-full bg-white p-3 text-[#2447d8] hover:bg-[#ffd84d]"
                        >
                            <FaPowerOff />
                        </button>
                    </div>
                </header>

                <h1 className="mt-12 text-5xl font-extrabold text-white">My notes</h1>
                <p className="mt-2 mb-10 text-blue-100">
                    {notes.length === 0 ? "No notes yet. Add your first one." : "Keep your thoughts organized in one place."}
                </p>

                <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">

                    <Link
                        href="/notes/add"
                        className="flex min-h-56 flex-col items-center justify-center gap-3 rounded-sm border-2 border-dashed border-white/60 text-lg font-bold text-white hover:bg-white/10"
                    >
                        <FaPlus className="text-3xl" />
                        Add new note
                    </Link>

                    {notes.map((item) => (
                        <article
                            key={item._id}
                            className={`${themeColors[item.color] || "bg-white"} flex min-h-56 flex-col justify-between rounded-sm p-5 text-[#14206b] shadow-xl transition odd:rotate-1 even:-rotate-1 hover:rotate-0 hover:scale-105`}
                        >
                            <div>
                                <h2 className="mb-3 break-words text-2xl font-bold">{item.title}</h2>
                                <p className="whitespace-pre-wrap break-words">{item.description}</p>
                            </div>

                            <div className="mt-5 flex items-center justify-between border-t border-[#14206b]/20 pt-3">
                                <span className="text-sm">
                                    {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : ""}
                                </span>
                                <div className="flex gap-1">
                                    <Link href={`/notes/${item._id}`} title="Edit note" aria-label="Edit note" className="rounded-full p-2 hover:bg-white/70">
                                        <FaEdit />
                                    </Link>
                                    <button onClick={() => handleDelete(item._id)} title="Delete note" aria-label="Delete note" className="rounded-full p-2 text-red-700 hover:bg-white/70">
                                        <FaTrash />
                                    </button>
                                </div>
                            </div>
                        </article>
                    ))}

                </div>
            </div>
        </main>
    )
}