import { Link } from "react-router";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 pt-24">
      <div className="text-center">
        <p className="text-8xl font-black text-purple-400">404</p>

        <h1 className="mt-5 text-3xl font-bold">Page Not Found</h1>

        <p className="mt-3 text-gray-500">
          The page you are looking for doesn't exist.
        </p>

        <Link
          to="/"
          className="mt-7 inline-block rounded-full bg-white px-6 py-3 font-bold text-black"
        >
          Go Home
        </Link>
      </div>
    </main>
  );
}