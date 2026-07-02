"use client";

export default function DriverPagination({
    currentPage,
    totalPages,
    setCurrentPage,
}: any) {
    return (
        <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3">
            <span className="text-sm text-slate-500">
                Page {currentPage} of{" "}
                {totalPages || 1}
            </span>

            <div className="flex gap-2">
                <button
                    disabled={
                        currentPage === 1
                    }
                    onClick={() =>
                        setCurrentPage(
                            (p: number) =>
                                p - 1
                        )
                    }
                    className="rounded-lg border px-3 py-2 disabled:opacity-50"
                >
                    Previous
                </button>

                <button
                    disabled={
                        currentPage ===
                        totalPages ||
                        totalPages === 0
                    }
                    onClick={() =>
                        setCurrentPage(
                            (p: number) =>
                                p + 1
                        )
                    }
                    className="rounded-lg border px-3 py-2 disabled:opacity-50"
                >
                    Next
                </button>
            </div>
        </div>
    );
}