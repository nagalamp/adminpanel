"use client";

import { useEffect, useMemo, useState } from "react";

import {
    Search,
    RefreshCw,
    Plus,
    Edit,
    Trash2,
    X,
} from "lucide-react";

import api from "@/lib/axios";

interface VehicleType {
    _id: string;


    name: string;

    serviceType:
    | "passenger"
    | "parcel"
    | "rental"
    | "truck"
    | "ambulance";

    category: string;

    seats: number;

    capacityTonnes: number;

    maxWeightKg: number;

    baseFare: number;

    farePerKm: number;

    farePerMinute: number;

    minimumFare: number;

    commissionPercentage: number;

    icon: string;

    image: string;

    active: boolean;

}

const initialForm = {
    name: "",


    serviceType: "passenger",

    category: "",

    seats: 1,

    capacityTonnes: 0,

    maxWeightKg: 0,

    baseFare: 0,

    farePerKm: 0,

    farePerMinute: 0,

    minimumFare: 0,

    commissionPercentage: 20,

    icon: "",

    image: "",

    active: true,


};

export default function VehicleTypesPage() {
    const [vehicleTypes, setVehicleTypes] =
        useState<VehicleType[]>([]);


    const [loading, setLoading] =
        useState(true);

    const [search, setSearch] =
        useState("");

    const [showModal, setShowModal] =
        useState(false);

    const [editingId, setEditingId] =
        useState<string | null>(null);

    const [form, setForm] =
        useState(initialForm);

    const loadVehicleTypes =
        async () => {
            try {
                setLoading(true);

                const response =
                    await api.get(
                        "/vehicle-types"
                    );

                setVehicleTypes(
                    response.data.data || []
                );
            } finally {
                setLoading(false);
            }
        };

    useEffect(() => {
        loadVehicleTypes();
    }, []);

    const filteredVehicles =
        useMemo(() => {
            return vehicleTypes.filter(
                vehicle =>
                    vehicle.name
                        .toLowerCase()
                        .includes(
                            search.toLowerCase()
                        )
            );
        }, [
            vehicleTypes,
            search,
        ]);

    const uploadFile =
        async (
            file: File,
            type:
                | "icon"
                | "image"
        ) => {
            const formData =
                new FormData();

            formData.append(
                "image",
                file
            );

            const response =
                await api.post(
                    "/vehicle-types/upload",
                    formData,
                    {
                        headers: {
                            "Content-Type":
                                "multipart/form-data",
                        },
                    }
                );

            setForm(prev => ({
                ...prev,
                [type]:
                    response.data.data
                        .url,
            }));
        };

    const handleSave =
        async () => {
            try {
                if (
                    editingId
                ) {
                    await api.put(
                        `/vehicle-types/${editingId}`,
                        form
                    );
                } else {
                    await api.post(
                        "/vehicle-types",
                        form
                    );
                }

                setShowModal(
                    false
                );

                setEditingId(
                    null
                );

                setForm(
                    initialForm
                );

                loadVehicleTypes();
            } catch (
            error: any
            ) {
                alert(
                    error?.response
                        ?.data
                        ?.message ||
                    "Failed"
                );
            }
        };

    const handleDelete =
        async (
            id: string
        ) => {
            if (
                !window.confirm(
                    "Delete vehicle type?"
                )
            )
                return;

            await api.delete(
                `/vehicle-types/${id}`
            );

            loadVehicleTypes();
        };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">
                        Vehicle Types
                    </h1>
                </div>

                <div className="flex gap-2">
                    <button
                        onClick={
                            loadVehicleTypes
                        }
                        className="rounded-xl bg-blue-600 px-4 py-2 text-white"
                    >
                        <RefreshCw size={16} />
                    </button>

                    <button
                        onClick={() =>
                            setShowModal(
                                true
                            )
                        }
                        className="rounded-xl bg-blue-600 px-4 py-2 text-white"
                    >
                        <Plus size={16} />
                    </button>
                </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />

                    <input
                        placeholder="Search vehicle"
                        value={search}
                        onChange={e =>
                            setSearch(
                                e.target.value
                            )
                        }
                        className="w-full rounded-xl border py-2 pl-10 pr-4"
                    />
                </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4">

                <table className="min-w-full divide-y divide-slate-200">
                    <thead className="bg-slate-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                                Vehicle
                            </th>

                            <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                                Service Type
                            </th>

                            <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                                Capacity
                            </th>

                            <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                                Fare / KM
                            </th>

                            <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                                Status
                            </th>

                            <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
                                Actions
                            </th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100 bg-white">
                        {filteredVehicles.map(
                            vehicle => (
                                <tr
                                    key={
                                        vehicle._id
                                    }
                                    className="hover:bg-slate-50 transition-colors"
                                >
                                    <td className="whitespace-nowrap px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="h-12 w-12 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                                                {vehicle.icon ? (
                                                    <img
                                                        src={
                                                            vehicle.icon
                                                        }
                                                        alt={
                                                            vehicle.name
                                                        }
                                                        className="h-full w-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="flex h-full items-center justify-center text-slate-400">
                                                        🚗
                                                    </div>
                                                )}
                                            </div>

                                            <div>
                                                <p className="font-medium text-slate-900">
                                                    {
                                                        vehicle.name
                                                    }
                                                </p>

                                                <p className="text-xs text-slate-500">
                                                    {
                                                        vehicle.category
                                                    }
                                                </p>
                                            </div>
                                        </div>
                                    </td>

                                    <td className="whitespace-nowrap px-6 py-4">
                                        <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700 capitalize">
                                            {
                                                vehicle.serviceType
                                            }
                                        </span>
                                    </td>

                                    <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-700">
                                        {vehicle.serviceType ===
                                            "truck"
                                            ? `${vehicle.capacityTonnes} Ton`
                                            : vehicle.serviceType ===
                                                "parcel"
                                                ? `${vehicle.maxWeightKg} Kg`
                                                : `${vehicle.seats} Seats`}
                                    </td>

                                    <td className="whitespace-nowrap px-6 py-4 font-medium text-slate-900">
                                        ₹
                                        {
                                            vehicle.farePerKm
                                        }
                                    </td>

                                    <td className="whitespace-nowrap px-6 py-4">
                                        {vehicle.active ? (
                                            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                                                Active
                                            </span>
                                        ) : (
                                            <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-700">
                                                Inactive
                                            </span>
                                        )}
                                    </td>

                                    <td className="whitespace-nowrap px-6 py-4">
                                        <div className="flex justify-end gap-2">
                                            <button
                                                onClick={() => {
                                                    setEditingId(
                                                        vehicle._id
                                                    );

                                                    setForm(
                                                        vehicle as any
                                                    );

                                                    setShowModal(
                                                        true
                                                    );
                                                }}
                                                className="rounded-lg border border-blue-200 bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                                            >
                                                <Edit
                                                    size={
                                                        16
                                                    }
                                                />
                                            </button>

                                            <button
                                                onClick={() =>
                                                    handleDelete(
                                                        vehicle._id
                                                    )
                                                }
                                                className="rounded-lg border border-red-200 bg-red-50 p-2 text-red-600 hover:bg-red-100"
                                            >
                                                <Trash2
                                                    size={
                                                        16
                                                    }
                                                />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )
                        )}
                    </tbody>
                </table>

            </div>

            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                    <div className="max-h-[90vh] w-full max-w-3xl overflow-auto rounded-2xl bg-white p-6">
                        <div className="mb-6 flex items-center justify-between">
                            <h2 className="text-xl font-semibold">
                                {editingId
                                    ? "Edit Vehicle Type"
                                    : "Add Vehicle Type"}
                            </h2>

                            <button
                                onClick={() =>
                                    setShowModal(
                                        false
                                    )
                                }
                            >
                                <X />
                            </button>
                        </div>

                        <div className="grid grid-cols-2 gap-4">

                            <div>
                                <label className="mb-2 block text-sm font-medium">
                                    Vehicle Name
                                </label>

                                <input
                                    value={form.name}
                                    onChange={e =>
                                        setForm({
                                            ...form,
                                            name:
                                                e.target.value,
                                        })
                                    }
                                    className="w-full rounded-xl border p-3"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium">
                                    Service Type
                                </label>

                                <select
                                    value={
                                        form.serviceType
                                    }
                                    onChange={e =>
                                        setForm({
                                            ...form,
                                            serviceType:
                                                e.target.value,
                                        })
                                    }
                                    className="w-full rounded-xl border p-3"
                                >
                                    <option value="passenger">
                                        Passenger
                                    </option>

                                    <option value="parcel">
                                        Parcel
                                    </option>

                                    <option value="rental">
                                        Rental
                                    </option>

                                    <option value="truck">
                                        Truck
                                    </option>

                                    <option value="ambulance">
                                        Ambulance
                                    </option>
                                </select>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium">
                                    Category
                                </label>

                                <input
                                    value={
                                        form.category
                                    }
                                    onChange={e =>
                                        setForm({
                                            ...form,
                                            category:
                                                e.target.value,
                                        })
                                    }
                                    className="w-full rounded-xl border p-3"
                                />
                            </div>

                            {/* Capacity */}

                            {(form.serviceType ===
                                "passenger" ||
                                form.serviceType ===
                                "rental" ||
                                form.serviceType ===
                                "ambulance") && (
                                    <div>
                                        <label className="mb-2 block text-sm font-medium">
                                            Number of Seats
                                        </label>

                                        <input
                                            type="number"
                                            value={
                                                form.seats
                                            }
                                            onChange={e =>
                                                setForm({
                                                    ...form,
                                                    seats:
                                                        Number(
                                                            e.target
                                                                .value
                                                        ),
                                                })
                                            }
                                            className="w-full rounded-xl border p-3"
                                        />
                                    </div>
                                )}

                            {form.serviceType ===
                                "truck" && (
                                    <div>
                                        <label className="mb-2 block text-sm font-medium">
                                            Capacity (Tonnes)
                                        </label>

                                        <input
                                            type="number"
                                            value={
                                                form.capacityTonnes
                                            }
                                            onChange={e =>
                                                setForm({
                                                    ...form,
                                                    capacityTonnes:
                                                        Number(
                                                            e.target
                                                                .value
                                                        ),
                                                })
                                            }
                                            className="w-full rounded-xl border p-3"
                                        />
                                    </div>
                                )}

                            {form.serviceType ===
                                "parcel" && (
                                    <div>
                                        <label className="mb-2 block text-sm font-medium">
                                            Max Weight (KG)
                                        </label>

                                        <input
                                            type="number"
                                            value={
                                                form.maxWeightKg
                                            }
                                            onChange={e =>
                                                setForm({
                                                    ...form,
                                                    maxWeightKg:
                                                        Number(
                                                            e.target
                                                                .value
                                                        ),
                                                })
                                            }
                                            className="w-full rounded-xl border p-3"
                                        />
                                    </div>
                                )}

                            <div>
                                <label className="mb-2 block text-sm font-medium">
                                    Base Fare (₹)
                                </label>

                                <input
                                    type="number"
                                    value={
                                        form.baseFare
                                    }
                                    onChange={e =>
                                        setForm({
                                            ...form,
                                            baseFare:
                                                Number(
                                                    e.target
                                                        .value
                                                ),
                                        })
                                    }
                                    className="w-full rounded-xl border p-3"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium">
                                    Fare Per KM (₹)
                                </label>

                                <input
                                    type="number"
                                    value={
                                        form.farePerKm
                                    }
                                    onChange={e =>
                                        setForm({
                                            ...form,
                                            farePerKm:
                                                Number(
                                                    e.target
                                                        .value
                                                ),
                                        })
                                    }
                                    className="w-full rounded-xl border p-3"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium">
                                    Fare Per Minute (₹)
                                </label>

                                <input
                                    type="number"
                                    value={
                                        form.farePerMinute
                                    }
                                    onChange={e =>
                                        setForm({
                                            ...form,
                                            farePerMinute:
                                                Number(
                                                    e.target
                                                        .value
                                                ),
                                        })
                                    }
                                    className="w-full rounded-xl border p-3"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium">
                                    Minimum Fare (₹)
                                </label>

                                <input
                                    type="number"
                                    value={
                                        form.minimumFare
                                    }
                                    onChange={e =>
                                        setForm({
                                            ...form,
                                            minimumFare:
                                                Number(
                                                    e.target
                                                        .value
                                                ),
                                        })
                                    }
                                    className="w-full rounded-xl border p-3"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium">
                                    Commission (%)
                                </label>

                                <input
                                    type="number"
                                    value={
                                        form.commissionPercentage
                                    }
                                    onChange={e =>
                                        setForm({
                                            ...form,
                                            commissionPercentage:
                                                Number(
                                                    e.target
                                                        .value
                                                ),
                                        })
                                    }
                                    className="w-full rounded-xl border p-3"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium">
                                    Vehicle Icon
                                </label>

                                <input
                                    type="file"
                                    onChange={e =>
                                        e.target.files?.[0] &&
                                        uploadFile(
                                            e.target.files[0],
                                            "icon"
                                        )
                                    }
                                />

                                {form.icon && (
                                    <img
                                        src={
                                            form.icon
                                        }
                                        alt="Icon"
                                        className="mt-2 h-12 w-12 rounded-lg border"
                                    />
                                )}
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium">
                                    Vehicle Image
                                </label>

                                <input
                                    type="file"
                                    onChange={e =>
                                        e.target.files?.[0] &&
                                        uploadFile(
                                            e.target.files[0],
                                            "image"
                                        )
                                    }
                                />

                                {form.image && (
                                    <img
                                        src={
                                            form.image
                                        }
                                        alt="Vehicle"
                                        className="mt-2 h-12 w-12 rounded-lg border"
                                    />
                                )}
                            </div>

                        </div>

                        <div className="mt-6 flex justify-end gap-2">
                            <button
                                onClick={() =>
                                    setShowModal(
                                        false
                                    )
                                }
                                className="rounded-xl border px-4 py-2"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={
                                    handleSave
                                }
                                className="rounded-xl bg-blue-600 px-4 py-2 text-white"
                            >
                                Save
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );


}
