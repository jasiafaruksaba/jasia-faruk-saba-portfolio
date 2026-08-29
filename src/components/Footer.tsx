import { Link } from "react-router";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">

        <div className="text-center md:text-left">
          <Link to="/" className="text-2xl font-black">
            Jasia Faruk Saba<span className="text-purple-400">.</span>
          </Link>

          <p className="mt-2 text-sm text-gray-500">
            MERN Stack Developer
          </p>
        </div>

        <div className="flex gap-3">
          <a
            href="https://github.com/jasiafaruksaba"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/10 px-4 py-3 text-gray-400 transition hover:border-purple-400 hover:text-white"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/jasia-faruk-saba/"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/10 px-4 py-3 text-gray-400 transition hover:border-purple-400 hover:text-white"
          >
            LinkedIn
          </a>

          <a
            href="mailto:your-email@example.com"
            className="rounded-full border border-white/10 px-4 py-3 text-gray-400 transition hover:border-purple-400 hover:text-white"
          >
            Email
          </a>
        </div>

        <p className="text-xs text-gray-600">
          © {new Date().getFullYear()} Jasia Faruk Saba
        </p>

      </div>
    </footer>
  );
}