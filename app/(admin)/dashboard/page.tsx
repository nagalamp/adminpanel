"use client";

import { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";

import api from "@/lib/axios";
import StatsCards from "./StatsCards";

interface DashboardStats {
    vehicles: number;
    drivers: number;
    onlineDrivers: number;
    bookings: number;
}

export default function DashboardPage() {
    const [loading, setLoading] =
        useState(true);

    const [stats, setStats] =
        useState<DashboardStats>({
            vehicles: 0,
            drivers: 0,
            onlineDrivers: 0,
            bookings: 0,
        });

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = async () => {
        try {
            setLoading(true);

            const [
                vehicleResponse,
                onlineDriversResponse,
                onboardedDriversResponse,
                bookingsResponse,
            ] = await Promise.all([

                api.get("/driver-vehicle/count"),

                api.get(
                    "/driver/online-count"
                ),

                api.get(
                    "/driver/drivers-onboarded"
                ),

                api.get(
                    "/rides/count"
                ),
            ]);

            setStats({
                vehicles:
                    vehicleResponse?.data?.count || 0,

                drivers:
                    onboardedDriversResponse
                        ?.data?.count || 0,

                onlineDrivers:
                    onlineDriversResponse
                        ?.data?.count || 0,

                bookings:
                    bookingsResponse
                        ?.data?.count || 0,
            });
        } catch (error) {
            console.error(
                "Dashboard Error:",
                error
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">
                        Dashboard
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        Platform Overview
                    </p>
                </div>

                <button
                    onClick={
                        loadDashboard
                    }
                    disabled={
                        loading
                    }
                    className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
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

            <StatsCards
                loading={
                    loading
                }
                vehicles={
                    stats.vehicles
                }
                drivers={
                    stats.drivers
                }
                onlineDrivers={
                    stats.onlineDrivers
                }
                bookings={
                    stats.bookings
                }
            />
        </div>
    );
}