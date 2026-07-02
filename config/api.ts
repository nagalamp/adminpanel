// config/api.ts

export const API_CONFIG = {
    BASE_URL: process.env.NEXT_PUBLIC_API_URL || "",
};

export const API_ENDPOINTS = {
    AUTH: {
        SIGNIN: "/auth/send-otp",
        SIGNUP: "/auth/verify-otp",
        PROFILE: "/auth/profile",
    },
};