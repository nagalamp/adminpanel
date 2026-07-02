"use client";

import { X } from "lucide-react";

interface Driver {
    _id: string;
    firstname: string;
    lastname: string;
}

interface VehicleType {
    _id: string;
    name: string;
}

interface VehicleForm {
    vehicleTypeId: string;
    vehicleName: string;
    vehicleNumber: string;
    color: string;
}

interface Props {
    showModal: boolean;

    setShowModal: (
        value: boolean
    ) => void;

    selectedDriver: Driver | null;

    vehicleTypes: VehicleType[];

    form: VehicleForm;

    setForm: React.Dispatch<
        React.SetStateAction<VehicleForm>
    >;

    handleAssignVehicle: () => void;
}

export default function VehicleModal({
    showModal,
    setShowModal,
    selectedDriver,
    vehicleTypes,
    form,
    setForm,
    handleAssignVehicle,
}: Props) {
    if (
        !showModal ||
        !selectedDriver
    ) {
        return null;
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
                {/* Header */}
                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-slate-900">
                        Assign Vehicle
                    </h2>

                    <button
                        onClick={() =>
                            setShowModal(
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

                {/* Form */}
                <div className="space-y-4">
                    <div>
                        <label className="mb-1 block text-sm font-medium text-slate-700">
                            Driver
                        </label>

                        <input
                            disabled
                            value={`${selectedDriver.firstname} ${selectedDriver.lastname}`}
                            className="w-full rounded-xl border border-slate-300 bg-slate-100 px-3 py-2"
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-slate-700">
                            Vehicle Type
                        </label>

                        <select
                            value={
                                form.vehicleTypeId
                            }
                            onChange={(
                                e
                            ) =>
                                setForm(
                                    (
                                        prev
                                    ) => ({
                                        ...prev,
                                        vehicleTypeId:
                                            e
                                                .target
                                                .value,
                                    })
                                )
                            }
                            className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                        >
                            <option value="">
                                Select Vehicle Type
                            </option>

                            {vehicleTypes.map(
                                (
                                    vehicle
                                ) => (
                                    <option
                                        key={
                                            vehicle._id
                                        }
                                        value={
                                            vehicle._id
                                        }
                                    >
                                        {
                                            vehicle.name
                                        }
                                    </option>
                                )
                            )}
                        </select>
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-slate-700">
                            Vehicle Name
                        </label>

                        <input
                            type="text"
                            value={
                                form.vehicleName
                            }
                            onChange={(
                                e
                            ) =>
                                setForm(
                                    (
                                        prev
                                    ) => ({
                                        ...prev,
                                        vehicleName:
                                            e
                                                .target
                                                .value,
                                    })
                                )
                            }
                            placeholder="Swift Dzire"
                            className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-slate-700">
                            Vehicle Number
                        </label>

                        <input
                            type="text"
                            value={
                                form.vehicleNumber
                            }
                            onChange={(
                                e
                            ) =>
                                setForm(
                                    (
                                        prev
                                    ) => ({
                                        ...prev,
                                        vehicleNumber:
                                            e
                                                .target
                                                .value
                                                .toUpperCase(),
                                    })
                                )
                            }
                            placeholder="KA01AB1234"
                            className="w-full rounded-xl border border-slate-300 px-3 py-2 uppercase outline-none focus:border-blue-500"
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-slate-700">
                            Vehicle Color
                        </label>

                        <input
                            type="text"
                            value={
                                form.color
                            }
                            onChange={(
                                e
                            ) =>
                                setForm(
                                    (
                                        prev
                                    ) => ({
                                        ...prev,
                                        color:
                                            e
                                                .target
                                                .value,
                                    })
                                )
                            }
                            placeholder="White"
                            className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                        />
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-6 flex justify-end gap-2">
                    <button
                        onClick={() =>
                            setShowModal(
                                false
                            )
                        }
                        className="rounded-xl border border-slate-300 px-4 py-2 text-slate-700 hover:bg-slate-50"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={
                            handleAssignVehicle
                        }
                        className="rounded-xl bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                    >
                        Save Vehicle
                    </button>
                </div>
            </div>
        </div>
    );
}