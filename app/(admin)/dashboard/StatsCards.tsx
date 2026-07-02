"use client";

import {
    Car,
    Users,
    Wifi,
    CalendarDays,
} from "lucide-react";

interface Props {
    loading: boolean;
    vehicles: number;
    drivers: number;
    onlineDrivers: number;
    bookings: number;
}

export default function StatsCards({
    loading,
    vehicles,
    drivers,
    onlineDrivers,
    bookings,
}: Props) {
    const cards = [
        {
            title: "Vehicles",
            value: vehicles,
            icon: Car,
            iconClass:
                "bg-orange-100 text-orange-600",
        },

        {
            title: "Drivers",
            value: drivers,
            icon: Users,
            iconClass:
                "bg-blue-100 text-blue-600",
        },

        {
            title: "Online Drivers",
            value: onlineDrivers,
            icon: Wifi,
            iconClass:
                "bg-green-100 text-green-600",
        },

        {
            title: "Bookings",
            value: bookings,
            icon: CalendarDays,
            iconClass:
                "bg-purple-100 text-purple-600",
        },
    ];

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((card) => {
                const Icon =
                    card.icon;

                return (
                    <div
                        key={
                            card.title
                        }
                        className="rounded-xl border border-slate-200 bg-white p-4"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                                    {
                                        card.title
                                    }
                                </p>

                                <h2 className="mt-1 text-2xl font-bold text-slate-900">
                                    {loading
                                        ? "--"
                                        : card.value.toLocaleString()}
                                </h2>
                            </div>

                            <div
                                className={`flex h-10 w-10 items-center justify-center rounded-lg ${card.iconClass}`}
                            >
                                <Icon
                                    size={
                                        20
                                    }
                                />
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}