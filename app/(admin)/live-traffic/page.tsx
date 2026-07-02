"use client";

import { useEffect, useMemo, useState } from "react";
import {
    GoogleMap,
    Marker,
    useJsApiLoader,
} from "@react-google-maps/api";

import api from "@/lib/axios";
import socket from "@/lib/socket";

type Driver = {
    _id: string;
    userId: string;
    latitude: number;
    longitude: number;
};

const mapContainerStyle = {
    width: "100%",
    height: "calc(100vh - 140px)",
};

export default function LiveTrafficPage() {
    const [drivers, setDrivers] = useState<Driver[]>([]);

    const { isLoaded } = useJsApiLoader({
        id: "google-map-script",
        googleMapsApiKey:
            process.env
                .NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "AIzaSyCLoU63oZLU0lhijNpksHn7eQZ8ckZu9kg",
    });

    /**
     * Initial Driver Load
     */
    useEffect(() => {
        const loadDrivers = async () => {
            try {
                const response =
                    await api.get(
                        "/driver-tracker/drivers"
                    );

                setDrivers(
                    response.data?.data || []
                );

                console.log(
                    "🚕 Drivers Loaded:",
                    response.data?.data
                );
            } catch (error) {
                console.error(
                    "Failed to load drivers",
                    error
                );
            }
        };

        loadDrivers();
    }, []);

    /**
     * Realtime Updates
     */
    useEffect(() => {
        const handleDriverUpdate = (
            driver: Driver
        ) => {
            console.log(
                "📍 Driver Updated:",
                driver
            );

            setDrivers((prev) => {
                const index =
                    prev.findIndex(
                        (d) =>
                            String(
                                d.userId
                            ) ===
                            String(
                                driver.userId
                            )
                    );

                if (index === -1) {
                    return [
                        ...prev,
                        driver,
                    ];
                }

                const updated = [...prev];

                updated[index] = {
                    ...updated[index],
                    ...driver,
                };

                return updated;
            });
        };

        socket.on(
            "driver-location-updated",
            handleDriverUpdate
        );

        return () => {
            socket.off(
                "driver-location-updated",
                handleDriverUpdate
            );
        };
    }, []);

    /**
     * Map Center
     */
    const center = useMemo(() => {
        if (
            drivers.length > 0 &&
            drivers[0].latitude &&
            drivers[0].longitude
        ) {
            return {
                lat: Number(
                    drivers[0].latitude
                ),
                lng: Number(
                    drivers[0].longitude
                ),
            };
        }

        return {
            lat: 12.9716,
            lng: 77.5946,
        };
    }, [drivers]);

    if (!isLoaded) {
        return (
            <div className="flex h-[600px] items-center justify-center">
                Loading Map...
            </div>
        );
    }

    return (
        <div className="space-y-4">
            <div>
                <h1 className="text-2xl font-bold">
                    Live Driver Tracking
                </h1>

                <p className="text-sm text-gray-500">
                    Real-time driver
                    locations
                </p>
            </div>

            <div className="overflow-hidden rounded-xl border">
                <GoogleMap
                    mapContainerStyle={
                        mapContainerStyle
                    }
                    center={center}
                    zoom={14}
                    options={{
                        streetViewControl:
                            false,
                        mapTypeControl:
                            false,
                        fullscreenControl:
                            true,
                    }}
                >
                    {drivers.map(
                        (driver) => {
                            if (
                                !driver.latitude ||
                                !driver.longitude
                            ) {
                                return null;
                            }

                            return (
                                <Marker
                                    key={String(
                                        driver.userId
                                    )}
                                    position={{
                                        lat: Number(
                                            driver.latitude
                                        ),
                                        lng: Number(
                                            driver.longitude
                                        ),
                                    }}
                                    icon={{
                                        url: "/car.png",
                                        scaledSize:
                                            new google.maps.Size(
                                                40,
                                                40
                                            ),
                                    }}
                                />
                            );
                        }
                    )}
                </GoogleMap>
            </div>
        </div>
    );
}