"use client";

const documentTypes = [
    "aadhaar_front",
    "aadhaar_back",
    "pan_front",
    "driving_license_front",
    "driving_license_back",
    "profile_photo",
    "bank_passbook",
    "vehicle_rc_front",
    "vehicle_rc_back",
    "vehicle_insurance",
];

export default function DriverDocumentUpload({
    documentType,
    setDocumentType,
    file,
    setFile,
    handleUpload,
}: any) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <h2 className="mb-4 font-semibold">
                Upload Document
            </h2>

            <div className="space-y-4">
                <select
                    value={
                        documentType
                    }
                    onChange={(
                        e
                    ) =>
                        setDocumentType(
                            e.target
                                .value
                        )
                    }
                    className="w-full rounded-xl border px-3 py-2"
                >
                    <option value="">
                        Select
                        Document
                    </option>

                    {documentTypes.map(
                        (
                            type
                        ) => (
                            <option
                                key={
                                    type
                                }
                                value={
                                    type
                                }
                            >
                                {
                                    type
                                }
                            </option>
                        )
                    )}
                </select>

                <input
                    type="file"
                    onChange={(
                        e
                    ) =>
                        setFile(
                            e
                                .target
                                .files?.[0]
                        )
                    }
                    className="w-full"
                />

                <button
                    onClick={
                        handleUpload
                    }
                    className="rounded-xl bg-blue-600 px-4 py-2 text-white"
                >
                    Upload
                </button>
            </div>
        </div>
    );
}