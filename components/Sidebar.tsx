"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
    Home,
    Map,
    Users,
    Car,
    FileBadge,
    LayoutDashboard,
    LogOut,
} from "lucide-react";

import { useEffect } from "react";
import { useAuthStore } from "@/store/auth.store";
import { logout } from "@/services/auth.service";

const menuItems = [
    {
        title: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        title: "Live Traffic",
        href: "/live-traffic",
        icon: Map,
    },
    {
        title: "Users",
        href: "/users",
        icon: Users,
    },
    {
        title: "Drivers",
        href: "/drivers",
        icon: Car,
    },
    {
        title: "Vehicle Types",
        href: "/vehicletypes",
        icon: Car,
    },
    {
        title: "Driver Documents",
        href: "/driver-documents",
        icon: FileBadge,
    },
];

export default function Sidebar() {
    const pathname = usePathname();
    const router = useRouter();

    const user = useAuthStore(
        (state) => state.user
    );

    const setUser = useAuthStore(
        (state) => state.setUser
    );

    const clearUser = useAuthStore(
        (state) => state.clearUser
    );

    useEffect(() => {
        if (!user) {
            const storedUser =
                localStorage.getItem("user");

            if (storedUser) {
                setUser(
                    JSON.parse(storedUser)
                );
            }
        }
    }, [user, setUser]);

    const handleLogout = async () => {
        try {
            await logout();
        } catch (error) {
            console.error(
                "Logout Error:",
                error
            );
        } finally {
            localStorage.removeItem(
                "user"
            );

            localStorage.removeItem(
                "token"
            );

            clearUser();

            router.replace("/");
        }
    };

    const fullName =
        `${user?.firstname || ""} ${user?.lastname || ""}`.trim() ||
        "Admin User";

    return (
        <aside className="flex h-screen w-72 shrink-0 flex-col border-r  bg-[#FFD700]">
            {/* Logo */}
            <div className="border-b border-yellow-600 p-2">
                <div className="flex items-center gap-3">
                    <Image
                        src="/logonew.png"
                        alt="GaadiGuru"
                        width={100}
                        height={100}
                        priority
                        className="rounded-xl"
                    />

                    <div>
                        <h1 className="text-2xl font-bold text-black">
                            {user?.userType ||
                                "Admin"}
                        </h1>

                        <p className="text-sm text-slate-700">
                            {user?.mobile ||
                                "No Mobile"}
                        </p>
                    </div>
                </div>
            </div>


            {/* Navigation */}
            <div className="flex-1 overflow-y-auto px-4 mt-2">


                <ul className="space-y-2 pb-6">
                    {menuItems.map((item) => {
                        const Icon =
                            item.icon;

                        const isActive =
                            pathname ===
                            item.href ||
                            pathname.startsWith(
                                `${item.href}/`
                            );

                        return (
                            <li
                                key={
                                    item.href
                                }
                            >
                                <Link
                                    href={
                                        item.href
                                    }
                                    className={`flex items-center gap-3 rounded-xl px-4 py-3 font-medium transition-all ${isActive
                                        ? "bg-[#FF3300] text-white"
                                        : "text-slate-900 hover:bg-yellow-400"
                                        }`}
                                >
                                    <Icon
                                        size={
                                            20
                                        }
                                    />

                                    <span>
                                        {
                                            item.title
                                        }
                                    </span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </div>

            {/* Footer */}
            <div className="border-t  bg-[#FFD700] p-4">
                <button
                    onClick={
                        handleLogout
                    }
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF3300] px-4 py-3 font-medium text-white transition hover:bg-[#E62E00]"
                >
                    <LogOut size={18} />
                    Logout
                </button>
            </div>
        </aside>
    );
}