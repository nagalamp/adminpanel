import api from "@/lib/axios";

export const sendOtp = async (
    mobile: string
) => {
    const { data } = await api.post(
        "/auth/send-otp",
        {
            mobile,
            deviceType: "web",
            userType: "admin",
        }
    );

    return data;
};

export const verifyOtp = async (
    mobile: string,
    otp: string
) => {
    const { data } = await api.post(
        "/auth/verify-otp",
        {
            mobile,
            otp,
            userType: "admin",
        }
    );

    return data;
};

export const logout = async () => {
    const { data } = await api.post(
        "/auth/logout"
    );

    return data;
};