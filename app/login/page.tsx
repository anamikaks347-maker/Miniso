"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { Bricolage_Grotesque } from "next/font/google";
import toast from "react-hot-toast";
import { signIn } from "next-auth/react";

const font = Bricolage_Grotesque({ subsets: ["latin"] });

const input =
  "mt-1 w-full rounded-lg border-2 border-[#14206b]/20 bg-white px-4 py-3 outline-none focus:border-[#2447d8]";

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const isRegister = mode === "register";
  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    if (isRegister && data.password !== data.confirmPassword) {
      setError("Passwords do not match. Type them again.");
      return;
    }
    setError("");

    if (isRegister) {
      // TODO: send `data` to your register API here
      return;
    }

    setLoading(true);
    const res = await signIn("credentials", {
      email: data.email,
      password: data.password,
      redirect: false,
    });

    if (res?.ok) {
      toast.success("Login successful!");
      setTimeout(() => {
        window.location.href = "/notes";
      }, 1000);
    } else {
      toast.error("Login failed. Check your email and password.");
      form.reset();
      setLoading(false);
    }
  }

  const field = (label: string, name: string, type: string, auto: string) => (
    <label className="block font-semibold">
      {label}
      <input
        className={input}
        name={name}
        type={type}
        autoComplete={auto}
        minLength={name === "password" && isRegister ? 8 : undefined}
        required
      />
    </label>
  );

  return (
    <main
      className={`${font.className} min-h-screen flex flex-col items-center justify-center bg-[#2447d8] px-6 py-12`}
    >
      <Link href="/" className="mb-10 text-4xl font-extrabold text-white">
        NoteFlow
      </Link>

      <div className="relative w-full max-w-md">
        <div aria-hidden="true" className="absolute inset-0 -rotate-6 rounded-sm bg-[#ffb3c7]" />
        <div aria-hidden="true" className="absolute inset-0 rotate-3 rounded-sm bg-[#a8f0d1]" />

        <form
          onSubmit={handleSubmit}
          className="relative space-y-4 rounded-sm bg-[#ffd84d] p-8 text-[#14206b] shadow-2xl"
        >
          <h1 className="text-3xl font-bold">
            {isRegister ? "Create your account" : "Welcome back"}
          </h1>

          {isRegister && field("Name", "name", "text", "name")}
          {field("Email", "email", "email", "email")}
          {field("Password", "password", "password", isRegister ? "new-password" : "current-password")}
          {isRegister && field("Confirm password", "confirmPassword", "password", "new-password")}

          {error && (
            <p role="alert" className="font-semibold text-red-700">
              {error}
            </p>
          )}

          <button
            disabled={loading}
            className="disabled:opacity-60 w-full rounded-full bg-[#2447d8] py-3 text-lg font-bold text-white shadow-[0_5px_0_#14206b] hover:translate-y-1 hover:shadow-[0_1px_0_#14206b]">
            {isRegister ? "Register" : loading ? "Logging in..." : "Log in"}
          </button>

          <p className="text-center">
            {isRegister ? "Already have an account? " : "New to NoteFlow? "}
            <Link href={isRegister ? "/login" : "/register"} className="font-bold underline">
              {isRegister ? "Log in" : "Register"}
            </Link>
          </p>
        </form>
      </div>
    </main>
  );
}