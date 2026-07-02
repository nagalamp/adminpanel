"use client";

import { Users } from "lucide-react";

export default function DriverStats({
    count,
}: {
    count: number;
}) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                    <Users size={22} />
                </div>

                <div>
                    <p className="text-sm text-slate-500">
                        Total Drivers
                    </p>

                    <h2 className="text-2xl font-bold">
                        {count}
                    </h2>
                </div>
            </div>
        </div>
    );
}