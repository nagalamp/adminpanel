"use client";

import { useEffect, useMemo, useState } from "react";
import { RefreshCw } from "lucide-react";

import api from "@/lib/axios";

import DriverStats from "@/components/drivers/DriverStats";
import DriverSearch from "@/components/drivers/DriverSearch";
import DriverTable from "@/components/drivers/DriverTable";
import DriverPagination from "@/components/drivers/DriverPagination";
import VehicleModal from "@/components/drivers/VehicleModal";
import VehicleDetailsModal from "@/components/drivers/VehicleDetailsModal";

const rowsPerPage = 5;

export default function DriversPage() {
    const [drivers, setDrivers] =
        useState([]);

    const [vehicleTypes, setVehicleTypes] =
        useState([]);

    const [loading, setLoading] =
        useState(true);

    const [search, setSearch] =
        useState("");

    const [currentPage, setCurrentPage] =
        useState(1);

    const [showModal, setShowModal] =
        useState(false);

    const [selectedDriver, setSelectedDriver] =
        useState(null);

    const [showViewModal, setShowViewModal] =
        useState(false);

    const [viewDriver, setViewDriver] =
        useState(null);

    const [form, setForm] =
        useState({
            vehicleTypeId: "",
            vehicleName: "",
            vehicleNumber: "",
            color: "",
        });

    const loadDrivers =
        async () => {
            try {
                const response =
                    await api.get(
                        "/driver-vehicles/drivers"
                    );

                setDrivers(
                    response.data?.data ||
                    []
                );
            } catch (error) {
                console.error(
                    "Load Drivers Error:",
                    error
                );
            }
        };

    const loadVehicleTypes =
        async () => {
            try {
                const response =
                    await api.get(
                        "/vehicle-types"
                    );

                setVehicleTypes(
                    response.data?.data ||
                    []
                );
            } catch (error) {
                console.error(
                    "Load Vehicle Types Error:",
                    error
                );
            }
        };

    const loadData =
        async () => {
            try {
                setLoading(true);

                await Promise.all([
                    loadDrivers(),
                    loadVehicleTypes(),
                ]);
            } catch (error) {
                console.error(
                    error
                );
            } finally {
                setLoading(false);
            }
        };

    useEffect(() => {
        loadData();
    }, []);

    const filteredDrivers =
        useMemo(() => {
            return drivers.filter(
                (driver) => {
                    const q =
                        search.toLowerCase();

                    return (
                        `${driver.firstname || ""
                            } ${driver.lastname || ""
                            }`
                            .toLowerCase()
                            .includes(q) ||
                        driver.mobile
                            ?.toLowerCase()
                            .includes(q) ||
                        driver.email
                            ?.toLowerCase()
                            .includes(q) ||
                        driver.vehicleName
                            ?.toLowerCase()
                            .includes(q) ||
                        driver.vehicleNumber
                            ?.toLowerCase()
                            .includes(q)
                    );
                }
            );
        }, [drivers, search]);

    const totalPages =
        Math.ceil(
            filteredDrivers.length /
            rowsPerPage
        );

    const startIndex =
        (currentPage - 1) *
        rowsPerPage;

    const paginatedDrivers =
        filteredDrivers.slice(
            startIndex,
            startIndex +
            rowsPerPage
        );

    const openVehicleModal = (
        driver
    ) => {
        setSelectedDriver(
            driver
        );

        setForm({
            vehicleTypeId: "",
            vehicleName:
                driver.vehicleName ||
                "",
            vehicleNumber:
                driver.vehicleNumber ||
                "",
            color: "",
        });

        setShowModal(true);
    };

    const handleAssignVehicle =
        async () => {
            try {
                if (
                    !selectedDriver
                )
                    return;

                await api.post(
                    "/driver-vehicles/assign",
                    {
                        driverId:
                            selectedDriver._id,
                        ...form,
                    }
                );

                setShowModal(
                    false
                );

                setSelectedDriver(
                    null
                );

                await loadDrivers();
            } catch (error) {
                console.error(
                    error
                );

                alert(
                    "Failed to save vehicle"
                );
            }
        };

    const handleViewVehicle = (
        driver
    ) => {
        setViewDriver(driver);

        setShowViewModal(
            true
        );
    };

    const handleDeleteVehicle =
        async (
            vehicleId
        ) => {
            const confirmed =
                window.confirm(
                    "Delete assigned vehicle?"
                );

            if (!confirmed)
                return;

            try {
                await api.delete(
                    `/driver-vehicles/${vehicleId}`
                );

                await loadDrivers();
            } catch (error) {
                console.error(
                    error
                );

                alert(
                    "Failed to delete vehicle"
                );
            }
        };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">
                        Drivers
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        Driver &
                        Vehicle
                        Management
                    </p>
                </div>

                <button
                    onClick={
                        loadData
                    }
                    disabled={
                        loading
                    }
                    className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
                >
                    <RefreshCw
                        size={16}
                        className={
                            loading
                                ? "animate-spin"
                                : ""
                        }
                    />

                    Refresh
                </button>
            </div>

            {/* Stats */}
            <DriverStats
                count={
                    drivers.length
                }
            />

            {/* Search */}
            <DriverSearch
                search={search}
                setSearch={(
                    value
                ) => {
                    setSearch(
                        value
                    );

                    setCurrentPage(
                        1
                    );
                }}
            />

            {/* Table */}
            <DriverTable
                drivers={
                    paginatedDrivers
                }
                loading={
                    loading
                }
                openVehicleModal={
                    openVehicleModal
                }
                handleViewVehicle={
                    handleViewVehicle
                }
                handleDeleteVehicle={
                    handleDeleteVehicle
                }
            />

            {/* Pagination */}
            <DriverPagination
                currentPage={
                    currentPage
                }
                totalPages={
                    totalPages
                }
                setCurrentPage={
                    setCurrentPage
                }
            />

            {/* Assign/Edit Vehicle */}
            <VehicleModal
                showModal={
                    showModal
                }
                setShowModal={
                    setShowModal
                }
                selectedDriver={
                    selectedDriver
                }
                vehicleTypes={
                    vehicleTypes
                }
                form={form}
                setForm={
                    setForm
                }
                handleAssignVehicle={
                    handleAssignVehicle
                }
            />

            {/* View Vehicle */}
            <VehicleDetailsModal
                showViewModal={
                    showViewModal
                }
                setShowViewModal={
                    setShowViewModal
                }
                viewDriver={
                    viewDriver
                }
            />
        </div>
    );
}