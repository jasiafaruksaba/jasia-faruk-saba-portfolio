import { ArrowLeft, ExternalLink } from "lucide-react";
import { Link } from "react-router";

export default function Resume() {
  return (
    <main className="min-h-screen px-4 pb-12 pt-28 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-purple-400">
              My Resume
            </p>

            <h1 className="mt-2 text-3xl font-black text-white sm:text-4xl">
              Jasia Faruk Saba
            </h1>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 text-sm font-semibold text-gray-300 transition hover:border-purple-400 hover:text-white"
            >
              <ArrowLeft size={17} />
              Back
            </Link>

            {/* Open PDF in browser */}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/10 px-5 py-2.5 text-sm font-semibold text-purple-200 transition hover:bg-purple-500/20"
            >
              Open PDF
              <ExternalLink size={17} />
            </a>
          </div>
        </div>

        {/* Resume Viewer */}
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] shadow-2xl shadow-purple-950/20">
          <iframe
            src="/resume.pdf"
            title="Jasia Faruk Saba Resume"
            className="h-[80vh] min-h-[700px] w-full"
          />
        </div>
      </div>
    </main>
  );
}