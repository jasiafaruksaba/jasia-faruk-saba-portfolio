import { useRef, useState } from "react";
import type { FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { Mail, MapPin, Send } from "lucide-react";
import SectionTitle from "../components/SectionTitle";

function GithubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-[19px] w-[19px]"
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.49.5.092.682-.217.682-.482 0-.237-.009-.866-.014-1.7-2.782.604-3.369-1.34-3.369-1.34-.455-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.004.071 1.532 1.03 1.532 1.03.892 1.53 2.341 1.088 2.91.832.091-.646.349-1.088.635-1.338-2.221-.253-4.555-1.111-4.555-4.944 0-1.091.39-1.984 1.029-2.682-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0 1 12 6.844a9.6 9.6 0 0 1 2.504.337c1.909-1.294 2.748-1.025 2.748-1.025.546 1.377.202 2.394.1 2.647.64.698 1.028 1.591 1.028 2.682 0 3.842-2.337 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.744 0 .267.18.578.688.48A10.001 10.001 0 0 0 22 12c0-5.523-4.477-10-10-10Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-[19px] w-[19px]"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V8.998h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.604 0 4.267 2.37 4.267 5.455v6.288ZM5.337 7.433a2.063 2.063 0 1 1 0-4.126 2.063 2.063 0 0 1 0-4.126ZM3.555 20.452h3.56V8.998h-3.56v11.454ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0Z" />
    </svg>
  );
}

export default function Contact() {
  const form = useRef<HTMLFormElement>(null);

  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.current) return;

    setSending(true);
    setSuccess("");
    setError("");

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      setSuccess(
        "Your message has been sent successfully. Thank you!"
      );

      form.current.reset();
    } catch (error) {
      console.error("EmailJS Error:", error);

      setError(
        "Something went wrong. Please try again later."
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="px-6 pb-24 pt-36 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="Contact"
          title="Let's work together"
          description="Have a project, opportunity or question? Feel free to send me a message."
        />

        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">

          {/* LEFT */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
            <h3 className="text-2xl font-bold text-white">
              Get in touch
            </h3>

            <p className="mt-4 leading-7 text-gray-400">
              I'm always open to discussing new projects, development
              opportunities and interesting ideas.
            </p>

            <div className="mt-8 space-y-7">

              {/* Email */}
              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
                  <Mail size={20} />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-500">
                    Email
                  </p>

                  <a
                    href="mailto:sabajasiafaruk@gmail.com"
                    className="mt-1 block text-sm text-gray-200 transition hover:text-purple-400"
                  >
                    sabajasiafaruk@gmail.com
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
                  <MapPin size={20} />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-500">
                    Location
                  </p>

                  <p className="mt-1 text-sm text-gray-200">
                    Bangladesh
                  </p>
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="mt-10">
              <p className="mb-4 text-sm font-medium text-gray-400">
                Find me online
              </p>

              <div className="flex gap-3">

                {/* GitHub */}
                <a
                  href="https://github.com/jasiafaruksaba"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-gray-400 transition hover:border-purple-400 hover:bg-purple-500/10 hover:text-white"
                >
                  <GithubIcon />
                </a>

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/jasia-faruk-saba/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-gray-400 transition hover:border-purple-400 hover:bg-purple-500/10 hover:text-white"
                >
                  <LinkedinIcon />
                </a>

              </div>
            </div>
          </div>

          {/* RIGHT - FORM */}
          <form
            ref={form}
            onSubmit={handleSubmit}
            className="rounded-3xl border border-white/10 bg-white/[0.03] p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">

              {/* Visitor Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Your Name
                </label>

                <input
                  id="name"
                  required
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-purple-400"
                />
              </div>

              {/* Visitor Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Your Email
                </label>

                <input
                  id="email"
                  required
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-purple-400"
                />
              </div>
            </div>

            {/* Message */}
            <div className="mt-5">
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-medium text-gray-300"
              >
                Message
              </label>

              <textarea
                id="message"
                required
                name="message"
                rows={8}
                placeholder="Write your message..."
                className="w-full resize-none rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-purple-400"
              />
            </div>

            {/* Success */}
            {success && (
              <p className="mt-5 rounded-xl border border-green-400/20 bg-green-400/10 px-4 py-3 text-sm text-green-300">
                {success}
              </p>
            )}

            {/* Error */}
            {error && (
              <p className="mt-5 rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-300">
                {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={sending}
              className="mt-6 flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#160b22] transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send size={17} />

              {sending ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}