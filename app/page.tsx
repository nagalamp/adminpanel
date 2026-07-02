"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Shield, Smartphone } from "lucide-react";

import { sendOtp, verifyOtp } from "@/services/auth.service";
import { useAuthStore } from "@/store/auth.store";

export default function LoginPage() {
  const router = useRouter();

  const setUser = useAuthStore(
    (state) => state.setUser
  );

  const [step, setStep] = useState<"mobile" | "otp">(
    "mobile"
  );

  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");

  const [loading, setLoading] = useState(false);
  const [resending, setResending] =
    useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSendOtp = async () => {
    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const response = await sendOtp(mobile);

      if (!response.success) {
        throw new Error(
          response.message || "Failed to send OTP"
        );
      }

      setSuccess("OTP sent successfully");
      setStep("otp");

      if (response.otp) {
        console.log("OTP:", response.otp);
      }
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
        err.message ||
        "Failed to send OTP"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    try {
      setResending(true);
      setError("");

      const response = await sendOtp(mobile);

      if (!response.success) {
        throw new Error(
          response.message || "Failed to resend OTP"
        );
      }

      setSuccess("OTP resent successfully");

      if (response.otp) {
        console.log("OTP:", response.otp);
      }
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
        err.message
      );
    } finally {
      setResending(false);
    }
  };

  const handleVerifyOtp = async () => {
    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const response = await verifyOtp(
        mobile,
        otp
      );

      if (!response.success) {
        throw new Error(
          response.message || "Invalid OTP"
        );
      }

      setUser(response.user);

      router.replace("/dashboard");
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
        err.message ||
        "OTP verification failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-100">
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* LEFT SIDE */}
        <div className="hidden lg:flex flex-col justify-center bg-slate-900 p-16 text-white">
          <div className="max-w-md">
            <h1 className="text-5xl font-bold leading-tight">
              Taxi Admin
              <br />
              Dashboard
            </h1>

            <p className="mt-6 text-lg text-slate-300">
              Manage bookings, drivers, customers,
              live traffic and operations from a
              single dashboard.
            </p>

            <div className="mt-12 space-y-6">
              <div className="flex items-center gap-4">
                <Shield className="h-8 w-8 text-green-400" />

                <div>
                  <h3 className="font-semibold">
                    Secure Login
                  </h3>
                  <p className="text-sm text-slate-400">
                    OTP based authentication
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Smartphone className="h-8 w-8 text-blue-400" />

                <div>
                  <h3 className="font-semibold">
                    Real-Time Tracking
                  </h3>
                  <p className="text-sm text-slate-400">
                    Monitor drivers and bookings
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center justify-center p-6">
          <div className="w-full max-w-md">
            <div className="rounded-3xl bg-white p-8 shadow-xl">
              <div className="mb-8 text-center">
                <h2 className="text-3xl font-bold text-slate-900">
                  Welcome Back
                </h2>

                <p className="mt-2 text-slate-500">
                  Sign in using OTP
                </p>
              </div>

              {error && (
                <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">
                  {error}
                </div>
              )}

              {success && (
                <div className="mb-4 rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-600">
                  {success}
                </div>
              )}

              {step === "mobile" && (
                <div className="space-y-5">
                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Mobile Number
                    </label>

                    <input
                      type="tel"
                      value={mobile}
                      maxLength={10}
                      onChange={(e) =>
                        setMobile(
                          e.target.value.replace(
                            /\D/g,
                            ""
                          )
                        )
                      }
                      placeholder="Enter mobile number"
                      className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                    />
                  </div>

                  <button
                    onClick={handleSendOtp}
                    disabled={
                      loading ||
                      mobile.length !== 10
                    }
                    className="w-full rounded-xl bg-blue-600 py-3 font-medium text-white transition hover:bg-blue-700 disabled:opacity-50"
                  >
                    {loading
                      ? "Sending OTP..."
                      : "Send OTP"}
                  </button>
                </div>
              )}

              {step === "otp" && (
                <div className="space-y-5">
                  <div className="rounded-xl bg-slate-100 p-3 text-center text-sm">
                    OTP sent to
                    <span className="ml-1 font-semibold">
                      {mobile}
                    </span>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Enter OTP
                    </label>

                    <input
                      type="text"
                      value={otp}
                      maxLength={6}
                      onChange={(e) =>
                        setOtp(
                          e.target.value.replace(
                            /\D/g,
                            ""
                          )
                        )
                      }
                      placeholder="000000"
                      className="w-full rounded-xl border border-slate-300 px-4 py-3 text-center text-2xl tracking-[10px] outline-none focus:border-green-500"
                    />
                  </div>

                  <button
                    onClick={handleVerifyOtp}
                    disabled={
                      loading || otp.length !== 6
                    }
                    className="w-full rounded-xl bg-green-600 py-3 font-medium text-white transition hover:bg-green-700 disabled:opacity-50"
                  >
                    {loading
                      ? "Verifying..."
                      : "Verify OTP"}
                  </button>

                  <button
                    onClick={handleResendOtp}
                    disabled={resending}
                    className="w-full rounded-xl border border-slate-300 py-3 font-medium text-slate-700 hover:bg-slate-50"
                  >
                    {resending
                      ? "Resending..."
                      : "Resend OTP"}
                  </button>

                  <button
                    onClick={() => {
                      setStep("mobile");
                      setOtp("");
                      setError("");
                      setSuccess("");
                    }}
                    className="w-full text-sm text-blue-600 hover:text-blue-700"
                  >
                    Change Mobile Number
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}