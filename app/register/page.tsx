"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Bricolage_Grotesque } from "next/font/google";
import toast from "react-hot-toast";

const font = Bricolage_Grotesque({ subsets: ["latin"] });

const inputClass =
  "mt-1 w-full rounded-lg border-2 border-[#14206b]/20 bg-white px-4 py-3 outline-none focus:border-[#2447d8]";

export default function Register() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState({ name: "", email: "", password: "" });

  const handleRegister = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
      });
      const res = await response.json();

      if (response.status === 201) {
        toast.success("Registration successful!");
        router.push("/login");
        return;
      }
      toast.error(res.message || "Registration failed!");
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong!");
    }
    setLoading(false);
  };

  const fields = [
    { key: "name", label: "Name", type: "text" },
    { key: "email", label: "Email", type: "email" },
    { key: "password", label: "Password", type: "password" },
  ] as const;

  return (
    <main className={`${font.className} min-h-screen flex flex-col items-center justify-center bg-[#2447d8] px-6 py-12`}>
      <Link href="/" className="mb-10 text-4xl font-extrabold text-white">
        NoteFlow
      </Link>

      <div className="relative w-full max-w-md">
        <div aria-hidden="true" className="absolute inset-0 -rotate-6 rounded-sm bg-[#ffb3c7]" />
        <div aria-hidden="true" className="absolute inset-0 rotate-3 rounded-sm bg-[#a8f0d1]" />

        <form onSubmit={handleRegister} className="relative space-y-4 rounded-sm bg-[#ffd84d] p-8 text-[#14206b] shadow-2xl">
          <h1 className="text-3xl font-bold">Create your account</h1>

          {fields.map(({ key, label, type }) => (
            <label key={key} className="block font-semibold">
              {label}
              <input
                type={type}
                value={user[key]}
                onChange={(e) => setUser({ ...user, [key]: e.target.value })}
                minLength={key === "password" ? 8 : undefined}
                className={inputClass}
                required
              />
            </label>
          ))}

          <button
            disabled={loading}
            className="w-full rounded-full bg-[#2447d8] py-3 text-lg font-bold text-white shadow-[0_5px_0_#14206b] hover:translate-y-1 hover:shadow-[0_1px_0_#14206b] disabled:opacity-60"
          >
            {loading ? "Please wait..." : "Register"}
          </button>

          <p className="text-center">
            Already have an account?{" "}
            <Link href="/login" className="font-bold underline">
              Log in
            </Link>
          </p>
        </form>
      </div>
    </main>
  );
}