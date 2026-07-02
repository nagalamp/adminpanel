import Link from "next/link";
import { TriangleAlert } from "lucide-react";

export default function NotFound() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-6">
            <div className="max-w-md text-center">
                <div className="mb-6 flex justify-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-100">
                        <TriangleAlert
                            size={40}
                            className="text-red-600"
                        />
                    </div>
                </div>

                <h1 className="text-6xl font-bold text-slate-900">
                    404
                </h1>

                <h2 className="mt-4 text-2xl font-semibold text-slate-900">
                    Page Not Found
                </h2>

                <p className="mt-3 text-slate-500">
                    The page you are looking for
                    doesn't exist or may have been
                    moved.
                </p>

                <div className="mt-8 flex justify-center gap-4">
                    <Link
                        href="/dashboard"
                        className="rounded-xl bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
                    >
                        Go to Dashboard
                    </Link>

                    <Link
                        href="/"
                        className="rounded-xl border border-slate-300 px-6 py-3 font-medium text-slate-700 transition hover:bg-slate-100"
                    >
                        Home
                    </Link>
                </div>
            </div>
        </div>
    );
}