"use client";

import { Search } from "lucide-react";

export default function DriverSearch({
    search,
    setSearch,
}: any) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="relative">
                <Search
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                    type="text"
                    value={search}
                    placeholder="Search driver..."
                    onChange={(e) =>
                        setSearch(
                            e.target.value
                        )
                    }
                    className="w-full rounded-xl border border-slate-300 py-3 pl-10 pr-4 outline-none focus:border-blue-500"
                />
            </div>
        </div>
    );
}