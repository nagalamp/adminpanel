"use client";

import { X } from "lucide-react";

interface Driver {
    _id: string;
    firstname: string;
    lastname: string;
    mobile: string;
    email: string;

    vehicleName?: string;
    vehicleNumber?: string;
    vehicleType?: string;
    seats?: number;

    active?: boolean;
}

interface Props {
    showViewModal: boolean;

    setShowViewModal: (
        value: boolean
    ) => void;

    viewDriver: Driver | null;
}

export default function VehicleDetailsModal({
    showViewModal,
    setShowViewModal,
    viewDriver,
}: Props) {
    if (
        !showViewModal ||
        !viewDriver
    ) {
        return null;
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
                {/* Header */}
                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-slate-900">
                        Vehicle Details
                    </h2>

                    <button
                        onClick={() =>
                            setShowViewModal(
                                false
                            )
                        }
                        className="rounded-lg p-2 hover:bg-slate-100"
                    >
                        <X
                            size={18}
                        />
                    </button>
                </div>

                {/* Driver Details */}
                <div className="space-y-4">
                    <div className="rounded-xl border border-slate-200 p-4">
                        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
                            Driver Information
                        </h3>

                        <div className="grid grid-cols-2 gap-3 text-sm">
                            <div>
                                <p className="text-slate-500">
                                    Name
                                </p>

                                <p className="font-medium text-slate-900">
                                    {
                                        viewDriver.firstname
                                    }{" "}
                                    {
                                        viewDriver.lastname
                                    }
                                </p>
                            </div>

                            <div>
                                <p className="text-slate-500">
                                    Mobile
                                </p>

                                <p className="font-medium text-slate-900">
                                    {
                                        viewDriver.mobile
                                    }
                                </p>
                            </div>

                            <div className="col-span-2">
                                <p className="text-slate-500">
                                    Email
                                </p>

                                <p className="font-medium text-slate-900">
                                    {viewDriver.email ||
                                        "-"}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Vehicle Details */}
                    <div className="rounded-xl border border-slate-200 p-4">
                        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
                            Vehicle Information
                        </h3>

                        <div className="grid grid-cols-2 gap-3 text-sm">
                            <div>
                                <p className="text-slate-500">
                                    Vehicle
                                </p>

                                <p className="font-medium text-slate-900">
                                    {viewDriver.vehicleName ||
                                        "-"}
                                </p>
                            </div>

                            <div>
                                <p className="text-slate-500">
                                    Number
                                </p>

                                <p className="font-medium text-slate-900">
                                    {viewDriver.vehicleNumber ||
                                        "-"}
                                </p>
                            </div>

                            <div>
                                <p className="text-slate-500">
                                    Type
                                </p>

                                <p className="font-medium text-slate-900">
                                    {viewDriver.vehicleType ||
                                        "-"}
                                </p>
                            </div>

                            <div>
                                <p className="text-slate-500">
                                    Seats
                                </p>

                                <p className="font-medium text-slate-900">
                                    {viewDriver.seats ||
                                        "-"}
                                </p>
                            </div>

                            <div className="col-span-2">
                                <p className="text-slate-500">
                                    Status
                                </p>

                                <span
                                    className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${viewDriver.active
                                            ? "bg-green-100 text-green-700"
                                            : "bg-yellow-100 text-yellow-700"
                                        }`}
                                >
                                    {viewDriver.active
                                        ? "Assigned"
                                        : "Not Assigned"}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-6 flex justify-end">
                    <button
                        onClick={() =>
                            setShowViewModal(
                                false
                            )
                        }
                        className="rounded-xl bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}