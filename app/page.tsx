import Link from "next/link";
import { Bricolage_Grotesque } from "next/font/google";

const font = Bricolage_Grotesque({ subsets: ["latin"] });

const notes = [
  {
    title: "Study notes",
    lines: ["Revise React hooks", "useEffect cleanup", "Practise MongoDB queries"],
    style: "bg-[#ffd84d] left-0 top-4 -rotate-6",
  },
  {
    title: "Reminders",
    lines: ["Call home at 7", "Pay the phone bill"],
    style: "bg-[#ffb3c7] right-0 top-0 rotate-6",
  },
  {
    title: "Work",
    lines: ["Finish landing page", "Push code to GitHub", "Reply to the team"],
    style: "bg-[#a8f0d1] left-[18%] bottom-0 -rotate-1",
  },
];

export default function Home() {
  return (
    <main
      className={`${font.className} min-h-screen overflow-hidden bg-[#2447d8] text-white flex items-center px-6 py-16`}
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-16 lg:grid-cols-2">
        <section>
          <h1 className="text-6xl sm:text-8xl font-extrabold tracking-tight">
            Miniso.
          </h1>
          <p className="mt-3 text-2xl sm:text-3xl font-semibold text-[#ffd84d]">
            Capture your ideas anytime, anywhere.
          </p>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-blue-100">
            Write down reminders, study notes and work tasks, then organize and
            update them all in one place.
          </p>
          <Link
            href="/login"
            className="mt-9 inline-block rounded-full bg-white px-8 py-4 text-lg font-bold text-[#2447d8] shadow-[0_6px_0_#14277d] transition hover:translate-y-1 hover:shadow-[0_2px_0_#14277d] focus-visible:outline focus-visible:outline-4 focus-visible:outline-[#ffd84d]"
          >
            Start now
          </Link>
        </section>

        <div
          aria-hidden="true"
          className="relative mx-auto h-[460px] w-full max-w-md text-[#14206b]"
        >
          {notes.map((note) => (
            <div
              key={note.title}
              className={`absolute w-56 sm:w-64 min-h-52 rounded-sm p-6 shadow-2xl transition duration-300 hover:z-10 hover:rotate-0 hover:scale-105 motion-reduce:transition-none ${note.style}`}
            >
              <h2 className="text-2xl font-bold">{note.title}</h2>
              <ul className="mt-4">
                {note.lines.map((line) => (
                  <li key={line} className="border-b border-[#14206b]/20 py-2">
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}