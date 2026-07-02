"use client";

import { useEffect, useState } from "react";

import api from "@/lib/axios";

import DriverList from "@/components/driver-documents/DriverList";
import DriverDocumentUpload from "@/components/driver-documents/DriverDocumentUpload";
import DriverDocumentTable from "@/components/driver-documents/DriverDocumentTable";

export default function DriverDocumentsPage() {
    const [drivers, setDrivers] =
        useState([]);

    const [selectedDriver, setSelectedDriver] =
        useState(null);

    const [documents, setDocuments] =
        useState([]);

    const [documentType, setDocumentType] =
        useState("");

    const [file, setFile] =
        useState(null);

    const [loading, setLoading] =
        useState(false);

    const [search, setSearch] =
        useState("");

    const loadDrivers =
        async () => {
            try {
                const response =
                    await api.get(
                        "/users/getusers"
                    );

                console.log(
                    "Drivers Response:",
                    response.data
                );

                if (
                    Array.isArray(
                        response.data
                    )
                ) {
                    setDrivers(
                        response.data
                    );
                } else if (
                    Array.isArray(
                        response.data
                            ?.data
                    )
                ) {
                    setDrivers(
                        response.data
                            .data
                    );
                } else if (
                    Array.isArray(
                        response.data
                            ?.drivers
                    )
                ) {
                    setDrivers(
                        response.data
                            .drivers
                    );
                } else {
                    setDrivers(
                        []
                    );
                }
            } catch (
            error
            ) {
                console.error(
                    "Load Drivers Error:",
                    error
                );

                setDrivers(
                    []
                );
            }
        };

    const loadDocuments =
        async (
            driverId
        ) => {
            try {
                const response =
                    await api.get(
                        `/driver-documents/driver/${driverId}`
                    );

                if (
                    Array.isArray(
                        response.data
                    )
                ) {
                    setDocuments(
                        response.data
                    );
                } else if (
                    Array.isArray(
                        response.data
                            ?.data
                    )
                ) {
                    setDocuments(
                        response.data
                            .data
                    );
                } else {
                    setDocuments(
                        []
                    );
                }
            } catch (
            error
            ) {
                console.error(
                    "Load Documents Error:",
                    error
                );

                setDocuments(
                    []
                );
            }
        };

    useEffect(() => {
        loadDrivers();
    }, []);

    useEffect(() => {
        if (
            selectedDriver?._id
        ) {
            loadDocuments(
                selectedDriver._id
            );
        }
    }, [
        selectedDriver,
    ]);

    const handleUpload =
        async () => {
            try {
                if (
                    !selectedDriver
                ) {
                    alert(
                        "Please select a driver"
                    );
                    return;
                }

                if (
                    !documentType
                ) {
                    alert(
                        "Please select document type"
                    );
                    return;
                }

                if (!file) {
                    alert(
                        "Please select a file"
                    );
                    return;
                }

                setLoading(
                    true
                );

                const formData =
                    new FormData();

                formData.append(
                    "driverId",
                    selectedDriver._id
                );

                formData.append(
                    "documentType",
                    documentType
                );

                formData.append(
                    "document",
                    file
                );

                await api.post(
                    "/driver-documents/upload",
                    formData,
                    {
                        headers: {
                            "Content-Type":
                                "multipart/form-data",
                        },
                    }
                );

                setDocumentType(
                    ""
                );

                setFile(
                    null
                );

                await loadDocuments(
                    selectedDriver._id
                );

                alert(
                    "Document uploaded successfully"
                );
            } catch (
            error
            ) {
                console.error(
                    error
                );

                alert(
                    "Upload failed"
                );
            } finally {
                setLoading(
                    false
                );
            }
        };

    const approveDocument =
        async (id) => {
            try {
                await api.put(
                    `/driver-documents/${id}/status`,
                    {
                        verificationStatus:
                            "approved",
                    }
                );

                await loadDocuments(
                    selectedDriver._id
                );
            } catch (
            error
            ) {
                console.error(
                    error
                );
            }
        };

    const rejectDocument =
        async (id) => {
            try {
                const remarks =
                    prompt(
                        "Reason for rejection"
                    );

                if (
                    remarks ===
                    null
                ) {
                    return;
                }

                await api.put(
                    `/driver-documents/${id}/status`,
                    {
                        verificationStatus:
                            "rejected",
                        remarks,
                    }
                );

                await loadDocuments(
                    selectedDriver._id
                );
            } catch (
            error
            ) {
                console.error(
                    error
                );
            }
        };

    const deleteDocument =
        async (id) => {
            try {
                const confirmed =
                    window.confirm(
                        "Delete this document?"
                    );

                if (
                    !confirmed
                ) {
                    return;
                }

                await api.delete(
                    `/driver-documents/${id}`
                );

                await loadDocuments(
                    selectedDriver._id
                );
            } catch (
            error
            ) {
                console.error(
                    error
                );
            }
        };

    const filteredDrivers =
        drivers.filter(
            (driver) =>
                `${driver.firstname || ""
                    } ${driver.lastname || ""
                    }`
                    .toLowerCase()
                    .includes(
                        search.toLowerCase()
                    ) ||
                driver.mobile
                    ?.toLowerCase()
                    ?.includes(
                        search.toLowerCase()
                    )
        );

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-slate-900">
                    Driver Documents
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                    Manage driver
                    KYC documents
                </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-4">
                {/* Left Panel */}
                <div className="space-y-4">
                    <div className="rounded-2xl border border-slate-200 bg-white p-4">
                        <input
                            type="text"
                            placeholder="Search driver..."
                            value={
                                search
                            }
                            onChange={(
                                e
                            ) =>
                                setSearch(
                                    e.target
                                        .value
                                )
                            }
                            className="w-full rounded-xl border border-slate-300 px-3 py-2"
                        />
                    </div>

                    <DriverList
                        drivers={
                            filteredDrivers
                        }
                        selectedDriver={
                            selectedDriver
                        }
                        setSelectedDriver={
                            setSelectedDriver
                        }
                    />
                </div>

                {/* Right Panel */}
                <div className="space-y-6 lg:col-span-3">
                    {selectedDriver ? (
                        <>
                            <div className="rounded-2xl border border-slate-200 bg-white p-4">
                                <h2 className="text-lg font-semibold">
                                    {
                                        selectedDriver.firstname
                                    }{" "}
                                    {
                                        selectedDriver.lastname
                                    }
                                </h2>

                                <p className="text-sm text-slate-500">
                                    {
                                        selectedDriver.mobile
                                    }
                                </p>

                                <p className="text-sm text-slate-500">
                                    {
                                        selectedDriver.email
                                    }
                                </p>
                            </div>

                            <DriverDocumentUpload
                                documentType={
                                    documentType
                                }
                                setDocumentType={
                                    setDocumentType
                                }
                                file={
                                    file
                                }
                                setFile={
                                    setFile
                                }
                                handleUpload={
                                    handleUpload
                                }
                                loading={
                                    loading
                                }
                            />

                            <DriverDocumentTable
                                documents={
                                    documents
                                }
                                approveDocument={
                                    approveDocument
                                }
                                rejectDocument={
                                    rejectDocument
                                }
                                deleteDocument={
                                    deleteDocument
                                }
                            />
                        </>
                    ) : (
                        <div className="flex min-h-[400px] items-center justify-center rounded-2xl border border-slate-200 bg-white">
                            <div className="text-center">
                                <h3 className="text-lg font-semibold">
                                    Select Driver
                                </h3>

                                <p className="mt-2 text-sm text-slate-500">
                                    Choose a
                                    driver
                                    from the
                                    left
                                    panel
                                    to
                                    manage
                                    documents
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}