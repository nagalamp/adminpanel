"use client";

import { useEffect, useMemo, useState } from "react";
import {
    Search,
    Users,
    RefreshCw,
} from "lucide-react";

import api from "@/lib/axios";

interface User {
    _id: string;
    mobile: string;
    userType: string;
    firstname: string;
    lastname: string;
    email: string;
    gender: string;
    dateOfBirth: string;
    profileImage: string;
    isVerified: boolean;
    deviceType: string;
    createdAt: string;
}

export default function UsersPage() {
    const [users, setUsers] =
        useState<User[]>([]);

    const [loading, setLoading] =
        useState(true);

    const [search, setSearch] =
        useState("");

    const [currentPage, setCurrentPage] =
        useState(1);

    const rowsPerPage = 10;

    const loadUsers = async () => {
        try {
            setLoading(true);

            const response =
                await api.get(
                    "/users/getusers"
                );

            setUsers(
                response.data?.data || []
            );
        } catch (error) {
            console.error(
                "Users Error:",
                error
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadUsers();
    }, []);

    const filteredUsers = useMemo(() => {
        return users.filter((user) => {
            const fullName =
                `${user.firstname || ""} ${user.lastname || ""}`.toLowerCase();

            return (
                fullName.includes(
                    search.toLowerCase()
                ) ||
                user.mobile.includes(
                    search
                ) ||
                user.userType
                    .toLowerCase()
                    .includes(
                        search.toLowerCase()
                    ) ||
                user.email
                    ?.toLowerCase()
                    .includes(
                        search.toLowerCase()
                    )
            );
        });
    }, [users, search]);

    const totalPages = Math.ceil(
        filteredUsers.length /
        rowsPerPage
    );

    const startIndex =
        (currentPage - 1) *
        rowsPerPage;

    const paginatedUsers =
        filteredUsers.slice(
            startIndex,
            startIndex +
            rowsPerPage
        );

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">
                        Users
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        Manage all platform
                        users
                    </p>
                </div>

                <button
                    onClick={loadUsers}
                    disabled={loading}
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

            {/* Stats */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                        <Users size={22} />
                    </div>

                    <div>
                        <p className="text-sm text-slate-500">
                            Total Users
                        </p>

                        <h2 className="text-2xl font-bold text-slate-900">
                            {users.length}
                        </h2>
                    </div>
                </div>
            </div>

            {/* Search */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <div className="relative">
                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                        type="text"
                        placeholder="Search by name, mobile, email or user type"
                        value={search}
                        onChange={(e) => {
                            setSearch(
                                e.target.value
                            );

                            setCurrentPage(
                                1
                            );
                        }}
                        className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 outline-none focus:border-blue-500"
                    />
                </div>
            </div>

            {/* Users Table */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <div className="overflow-x-auto">
                    <table className="min-w-full">
                        <thead className="bg-slate-50">
                            <tr>
                                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                                    Mobile
                                </th>

                                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                                    Name
                                </th>

                                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                                    Email
                                </th>

                                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                                    User Type
                                </th>

                                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                                    Gender
                                </th>

                                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                                    DOB
                                </th>

                                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                                    Device
                                </th>

                                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                                    Verified
                                </th>

                                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                                    Created
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {loading ? (
                                <tr>
                                    <td
                                        colSpan={
                                            9
                                        }
                                        className="py-10 text-center text-slate-500"
                                    >
                                        Loading
                                        users...
                                    </td>
                                </tr>
                            ) : paginatedUsers.length ===
                                0 ? (
                                <tr>
                                    <td
                                        colSpan={
                                            9
                                        }
                                        className="py-10 text-center text-slate-500"
                                    >
                                        No users
                                        found
                                    </td>
                                </tr>
                            ) : (
                                paginatedUsers.map(
                                    (
                                        user
                                    ) => (
                                        <tr
                                            key={
                                                user._id
                                            }
                                            className="border-t border-slate-200 hover:bg-slate-50"
                                        >
                                            <td className="px-4 py-3 text-sm text-slate-700">
                                                {
                                                    user.mobile
                                                }
                                            </td>

                                            <td className="px-4 py-3">
                                                <div className="flex items-center gap-3">
                                                    {user.profileImage ? (
                                                        <img
                                                            src={
                                                                user.profileImage
                                                            }
                                                            alt="Profile"
                                                            className="h-10 w-10 rounded-full object-cover"
                                                        />
                                                    ) : (
                                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200 font-semibold text-slate-600">
                                                            {user.firstname?.charAt(
                                                                0
                                                            ) ||
                                                                "U"}
                                                        </div>
                                                    )}

                                                    <div>
                                                        <p className="font-medium text-slate-900">
                                                            {`${user.firstname || ""
                                                                } ${user.lastname || ""
                                                                }`}
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="px-4 py-3 text-sm text-slate-600">
                                                {user.email ||
                                                    "-"}
                                            </td>

                                            <td className="px-4 py-3">
                                                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium capitalize text-slate-700">
                                                    {
                                                        user.userType
                                                    }
                                                </span>
                                            </td>

                                            <td className="px-4 py-3 text-sm capitalize text-slate-700">
                                                {user.gender ||
                                                    "-"}
                                            </td>

                                            <td className="px-4 py-3 text-sm text-slate-700">
                                                {user.dateOfBirth ||
                                                    "-"}
                                            </td>

                                            <td className="px-4 py-3 text-sm capitalize text-slate-700">
                                                {user.deviceType ||
                                                    "-"}
                                            </td>

                                            <td className="px-4 py-3">
                                                <span
                                                    className={`rounded-full px-3 py-1 text-xs font-medium ${user.isVerified
                                                            ? "bg-green-100 text-green-700"
                                                            : "bg-red-100 text-red-700"
                                                        }`}
                                                >
                                                    {user.isVerified
                                                        ? "Verified"
                                                        : "Pending"}
                                                </span>
                                            </td>

                                            <td className="px-4 py-3 text-sm text-slate-600">
                                                {new Date(
                                                    user.createdAt
                                                ).toLocaleDateString()}
                                            </td>
                                        </tr>
                                    )
                                )
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Pagination */}
            <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 md:flex-row md:items-center md:justify-between">
                <p className="text-sm text-slate-500">
                    Showing{" "}
                    <span className="font-medium text-slate-900">
                        {filteredUsers.length ===
                            0
                            ? 0
                            : startIndex +
                            1}
                    </span>{" "}
                    to{" "}
                    <span className="font-medium text-slate-900">
                        {Math.min(
                            startIndex +
                            rowsPerPage,
                            filteredUsers.length
                        )}
                    </span>{" "}
                    of{" "}
                    <span className="font-medium text-slate-900">
                        {
                            filteredUsers.length
                        }
                    </span>{" "}
                    users
                </p>

                <div className="flex items-center gap-2">
                    <button
                        onClick={() =>
                            setCurrentPage(
                                (
                                    prev
                                ) =>
                                    prev -
                                    1
                            )
                        }
                        disabled={
                            currentPage ===
                            1
                        }
                        className="rounded-lg border border-slate-300 px-3 py-2 text-sm hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        Previous
                    </button>

                    <span className="px-3 text-sm font-medium text-slate-700">
                        Page{" "}
                        {
                            currentPage
                        }{" "}
                        of{" "}
                        {totalPages ||
                            1}
                    </span>

                    <button
                        onClick={() =>
                            setCurrentPage(
                                (
                                    prev
                                ) =>
                                    prev +
                                    1
                            )
                        }
                        disabled={
                            currentPage ===
                            totalPages ||
                            totalPages ===
                            0
                        }
                        className="rounded-lg border border-slate-300 px-3 py-2 text-sm hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
}