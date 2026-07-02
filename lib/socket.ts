// lib/socket.ts

import { io, Socket } from "socket.io-client";

/**
 * IMPORTANT:
 * Do NOT use:
 * http://localhost:5005/api
 * http://192.168.x.x:5005/api
 *
 * Use only:
 * http://192.168.x.x:5005
 */
const SOCKET_URL =
    (
        process.env
            .NEXT_PUBLIC_API_URL || ""
    ).replace("/api", "") ||
    "http://localhost:5005";

console.log(
    "🌐 SOCKET_URL:",
    SOCKET_URL
);

export const socket: Socket = io(
    SOCKET_URL,
    {
        transports: [
            "websocket",
        ],

        autoConnect: true,

        reconnection: true,

        reconnectionAttempts: Infinity,

        reconnectionDelay: 1000,
    }
);

/**
 * Connected
 */
socket.on(
    "connect",
    () => {
        console.log(
            "🟢 Socket Connected:",
            socket.id
        );
    }
);

/**
 * Disconnected
 */
socket.on(
    "disconnect",
    (reason) => {
        console.log(
            "🔴 Socket Disconnected:",
            reason
        );
    }
);

/**
 * Connection Error
 */
socket.on(
    "connect_error",
    (error) => {
        console.log(
            "🚨 Socket Connection Error:",
            error.message
        );
    }
);

/**
 * Driver Location Update
 */
socket.on(
    "driver-location-updated",
    (driver) => {
        console.log(
            "📍 Driver Updated"
        );

        console.log(driver);
    }
);

export default socket;