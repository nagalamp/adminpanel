// lib/api.ts

import { API_CONFIG } from "@/config/api";

type RequestOptions = RequestInit & {
    token?: string;
};

const buildHeaders = (token?: string): HeadersInit => ({
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
});

export const api = {
    async get(url: string, token?: string) {
        const response = await fetch(`${API_CONFIG.BASE_URL}${url}`, {
            method: "GET",
            headers: buildHeaders(token),
        });

        return response.json();
    },

    async post(
        url: string,
        body?: unknown,
        token?: string
    ) {
        const response = await fetch(`${API_CONFIG.BASE_URL}${url}`, {
            method: "POST",
            headers: buildHeaders(token),
            body: JSON.stringify(body),
        });

        return response.json();
    },

    async put(
        url: string,
        body?: unknown,
        token?: string
    ) {
        const response = await fetch(`${API_CONFIG.BASE_URL}${url}`, {
            method: "PUT",
            headers: buildHeaders(token),
            body: JSON.stringify(body),
        });

        return response.json();
    },

    async patch(
        url: string,
        body?: unknown,
        token?: string
    ) {
        const response = await fetch(`${API_CONFIG.BASE_URL}${url}`, {
            method: "PATCH",
            headers: buildHeaders(token),
            body: JSON.stringify(body),
        });

        return response.json();
    },

    async delete(url: string, token?: string) {
        const response = await fetch(`${API_CONFIG.BASE_URL}${url}`, {
            method: "DELETE",
            headers: buildHeaders(token),
        });

        return response.json();
    },
};