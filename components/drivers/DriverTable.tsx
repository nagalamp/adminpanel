"use client";

import {
    Edit,
    Eye,
    Plus,
    Trash2,
} from "lucide-react";

interface Driver {
    _id: string;
    firstname: string;
    lastname: string;
    mobile: string;
    email: string;

    vehicleId?: string;
    vehicleName?: string;
    vehicleNumber?: string;
    vehicleType?: string;
    seats?: number;

    active?: boolean;
}

interface Props {
    drivers: Driver[];

    loading: boolean;

    openVehicleModal: (
        driver: Driver
    ) => void;

    handleViewVehicle: (
        driver: Driver
    ) => void;

    handleDeleteVehicle: (
        vehicleId: string
    ) => void;
}

export default function DriverTable({
    drivers,
    loading,
    openVehicleModal,
    handleViewVehicle,
    handleDeleteVehicle,
}: Props) {
    return (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="overflow-x-auto">
                <table className="min-w-full">
                    <thead className="bg-slate-50">
                        <tr>
                            <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                                Driver
                            </th>

                            <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                                Mobile
                            </th>

                            <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                                Email
                            </th>

                            <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                                Vehicle
                            </th>

                            <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                                Number
                            </th>

                            <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                                Type
                            </th>

                            <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                                Seats
                            </th>

                            <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                                Status
                            </th>

                            <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                                Manage
                            </th>
                        </tr>
                    </thead>

                    <tbody>
                        {loading ? (
                            <tr>
                                <td
                                    colSpan={9}
                                    className="py-10 text-center text-slate-500"
                                >
                                    Loading...
                                </td>
                            </tr>
                        ) : drivers.length ===
                            0 ? (
                            <tr>
                                <td
                                    colSpan={9}
                                    className="py-10 text-center text-slate-500"
                                >
                                    No drivers found
                                </td>
                            </tr>
                        ) : (
                            drivers.map(
                                (
                                    driver
                                ) => (
                                    <tr
                                        key={
                                            driver._id
                                        }
                                        className="border-t border-slate-200 hover:bg-slate-50"
                                    >
                                        <td className="px-4 py-3">
                                            <div>
                                                <p className="font-medium text-slate-900">
                                                    {`${driver.firstname || ""
                                                        } ${driver.lastname || ""
                                                        }`}
                                                </p>
                                            </div>
                                        </td>

                                        <td className="px-4 py-3 text-slate-700">
                                            {
                                                driver.mobile
                                            }
                                        </td>

                                        <td className="px-4 py-3 text-slate-700">
                                            {driver.email ||
                                                "-"}
                                        </td>

                                        <td className="px-4 py-3 text-slate-700">
                                            {driver.vehicleName ||
                                                "-"}
                                        </td>

                                        <td className="px-4 py-3 text-slate-700">
                                            {driver.vehicleNumber ||
                                                "-"}
                                        </td>

                                        <td className="px-4 py-3 text-slate-700">
                                            {driver.vehicleType ||
                                                "-"}
                                        </td>

                                        <td className="px-4 py-3 text-slate-700">
                                            {driver.seats ||
                                                "-"}
                                        </td>

                                        <td className="px-4 py-3">
                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-medium ${driver.active
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-yellow-100 text-yellow-700"
                                                    }`}
                                            >
                                                {driver.active
                                                    ? "Assigned"
                                                    : "Not Assigned"}
                                            </span>
                                        </td>

                                        <td className="px-4 py-3">
                                            <div className="flex flex-wrap gap-2">
                                                <button
                                                    onClick={() =>
                                                        openVehicleModal(
                                                            driver
                                                        )
                                                    }
                                                    className="flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-2 text-xs font-medium text-white hover:bg-blue-700"
                                                >
                                                    {driver.vehicleId ? (
                                                        <>
                                                            <Edit
                                                                size={
                                                                    14
                                                                }
                                                            />
                                                            Edit
                                                        </>
                                                    ) : (
                                                        <>
                                                            <Plus
                                                                size={
                                                                    14
                                                                }
                                                            />
                                                            Assign
                                                        </>
                                                    )}
                                                </button>

                                                {driver.vehicleId && (
                                                    <>
                                                        <button
                                                            onClick={() =>
                                                                handleViewVehicle(
                                                                    driver
                                                                )
                                                            }
                                                            className="flex items-center gap-1 rounded-lg bg-slate-700 px-3 py-2 text-xs font-medium text-white hover:bg-slate-800"
                                                        >
                                                            <Eye
                                                                size={
                                                                    14
                                                                }
                                                            />
                                                            View
                                                        </button>

                                                        <button
                                                            onClick={() =>
                                                                handleDeleteVehicle(
                                                                    driver.vehicleId!
                                                                )
                                                            }
                                                            className="flex items-center gap-1 rounded-lg bg-red-600 px-3 py-2 text-xs font-medium text-white hover:bg-red-700"
                                                        >
                                                            <Trash2
                                                                size={
                                                                    14
                                                                }
                                                            />
                                                            Delete
                                                        </button>
                                                    </>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                )
                            )
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}