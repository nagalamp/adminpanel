// store/auth.store.ts

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface User {
    _id: string;
    mobile: string;
    userType: string;
    firstname?: string;
    lastname?: string;
    email?: string;
    profileImage?: string;
}

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;

    setUser: (user: User) => void;
    clearUser: () => void;
}

export const useAuthStore =
    create<AuthState>()(
        persist(
            (set) => ({
                user: null,

                isAuthenticated:
                    false,

                setUser: (
                    user
                ) =>
                    set({
                        user,
                        isAuthenticated:
                            true,
                    }),

                clearUser: () =>
                    set({
                        user: null,
                        isAuthenticated:
                            false,
                    }),
            }),
            {
                name: "auth-storage",
            }
        )
    );