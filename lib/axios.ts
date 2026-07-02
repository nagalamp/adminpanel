import axios from "axios";

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    withCredentials: true, // Required for HttpOnly cookies
    headers: {
        "Content-Type": "application/json",
    },
});

/**
 * Request Interceptor
 */
api.interceptors.request.use(
    (config) => {
        return config;
    },
    (error) => Promise.reject(error)
);

/**
 * Response Interceptor
 */
api.interceptors.response.use(
    (response) => response,

    (error) => {
        const status = error?.response?.status;

        switch (status) {
            case 401:
                if (typeof window !== "undefined") {
                    window.location.href = "/";
                }
                break;

            case 403:
                console.error("Access denied");
                break;

            case 500:
                console.error("Internal server error");
                break;

            default:
                console.error(
                    error?.response?.data?.message ||
                    "Something went wrong"
                );
        }

        return Promise.reject(error);
    }
);

export default api;