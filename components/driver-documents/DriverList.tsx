"use client";

export default function DriverList({
    drivers = [],
    selectedDriver,
    setSelectedDriver,
}) {
    if (
        !Array.isArray(drivers)
    ) {
        return (
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
                No drivers found
            </div>
        );
    }

    return (
        <div className="rounded-2xl border border-slate-200 bg-white">
            <div className="border-b border-slate-200 p-4">
                <h2 className="font-semibold text-slate-900">
                    Drivers
                </h2>
            </div>

            <div className="max-h-[700px] overflow-y-auto">
                {drivers.length ===
                    0 ? (
                    <div className="p-4 text-center text-sm text-slate-500">
                        No drivers found
                    </div>
                ) : (
                    drivers.map(
                        (
                            driver
                        ) => (
                            <button
                                key={
                                    driver._id
                                }
                                onClick={() =>
                                    setSelectedDriver(
                                        driver
                                    )
                                }
                                className={`w-full border-b border-slate-100 p-4 text-left transition hover:bg-slate-50 ${selectedDriver?._id ===
                                        driver._id
                                        ? "bg-blue-50"
                                        : ""
                                    }`}
                            >
                                <div className="font-medium text-slate-900">
                                    {`${driver.firstname || ""
                                        } ${driver.lastname || ""
                                        }`}
                                </div>

                                <div className="text-sm text-slate-500">
                                    {
                                        driver.mobile
                                    }
                                </div>
                            </button>
                        )
                    )
                )}
            </div>
        </div>
    );
}