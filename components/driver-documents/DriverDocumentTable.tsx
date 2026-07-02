"use client";

import DocumentStatusBadge from "./DocumentStatusBadge";

export default function DriverDocumentTable({
    documents,
    approveDocument,
    rejectDocument,
    deleteDocument,
}: any) {
    return (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <table className="min-w-full">
                <thead className="bg-slate-50">
                    <tr>
                        <th className="px-4 py-3 text-left">
                            Type
                        </th>

                        <th className="px-4 py-3 text-left">
                            Status
                        </th>

                        <th className="px-4 py-3 text-left">
                            Uploaded
                        </th>

                        <th className="px-4 py-3 text-left">
                            Actions
                        </th>
                    </tr>
                </thead>

                <tbody>
                    {documents.map(
                        (
                            doc: any
                        ) => (
                            <tr
                                key={
                                    doc._id
                                }
                                className="border-t"
                            >
                                <td className="px-4 py-3">
                                    {
                                        doc.documentType
                                    }
                                </td>

                                <td className="px-4 py-3">
                                    <DocumentStatusBadge
                                        status={
                                            doc.verificationStatus
                                        }
                                    />
                                </td>

                                <td className="px-4 py-3">
                                    {new Date(
                                        doc.createdAt
                                    ).toLocaleDateString()}
                                </td>

                                <td className="px-4 py-3">
                                    <div className="flex gap-2">
                                        <a
                                            href={
                                                doc.fileUrl
                                            }
                                            target="_blank"
                                            className="rounded bg-slate-700 px-3 py-1 text-white"
                                        >
                                            View
                                        </a>

                                        <button
                                            onClick={() =>
                                                approveDocument(
                                                    doc._id
                                                )
                                            }
                                            className="rounded bg-green-600 px-3 py-1 text-white"
                                        >
                                            Approve
                                        </button>

                                        <button
                                            onClick={() =>
                                                rejectDocument(
                                                    doc._id
                                                )
                                            }
                                            className="rounded bg-yellow-600 px-3 py-1 text-white"
                                        >
                                            Reject
                                        </button>

                                        <button
                                            onClick={() =>
                                                deleteDocument(
                                                    doc._id
                                                )
                                            }
                                            className="rounded bg-red-600 px-3 py-1 text-white"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        )
                    )}
                </tbody>
            </table>
        </div>
    );
}