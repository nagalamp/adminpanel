"use client";

interface Props {
    status?: string;
}

export default function DocumentStatusBadge({
    status = "pending",
}: Props) {
    const styles: Record<
        string,
        string
    > = {
        pending:
            "bg-yellow-100 text-yellow-700",

        approved:
            "bg-green-100 text-green-700",

        rejected:
            "bg-red-100 text-red-700",
    };

    return (
        <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${styles[status] ||
                styles.pending
                }`}
        >
            {status}
        </span>
    );
}