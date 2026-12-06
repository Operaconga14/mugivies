"use client";
import Link from "next/link";
import { useState } from "react";

export default function Login() {
    const [accountType, setAccountType] = useState("");

    return (
        <div className="bg-[var(--form-bg)]/30 h-fit w-75 md:w-105 rounded-md px-5 py-5">
            <div className="flex inline">
                <h1 className="text-2xl font-bold">Welcome back</h1>
                <p className="text-[14px] mt-3 text-[var(--dead-green-3)]">
                    Sign in to your music community.
                </p>
            </div>
            {/* Form */}
            <form>
                <div className="grid grid-cols-1 gap-3 mt-4">
                    {/* Email */}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="font-semibold">
                            Email
                        </label>
                        <input
                            name="email"
                            type="text"
                            placeholder="you@example.com"
                            className="border border-[var(--green-accent)]/35 text-white/40 py-2 px-2 rounded-lg bg-[var(--input-green)] focus:outline-none focus:border-green-500/30 placeholder-[var(--dead-green)]"
                        />
                    </div>
                    {/* PAssword */}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="username" className="font-semibold">
                            Password
                        </label>
                        <input
                            name="password"
                            type="password"
                            placeholder="Create a password"
                            className="border border-[var(--green-accent)]/35 text-white/40 py-2 px-2 rounded-lg bg-[var(--input-green)] focus:outline-none focus:border-green-500/30 placeholder-[var(--dead-green)]"
                        />
                    </div>
                    {/* Submit Button */}
                    <button
                        type="button"
                        className={`mt-3 border border-[var(--green-accent)] font-semibold text-[13px] py-2 px-3 bg-[var(--input-green)] rounded-sm `}
                        onClick={() => {}}>
                        Sign in
                    </button>
                    {/* Terms and Login link */}
                    <div className="grid grid-cols-1 gap-2">
                        <p className="text-[13px] font-semibold text-[var(--dead-green-3)]">
                            New to MuGivies?
                            <Link
                                href={"/signup"}
                                className="text-[var(--secondary)]/80">
                                {" "}
                                Create an acount
                            </Link>
                        </p>
                        <p className="text-[var(--dead-green)] text-[11px] font-bold">
                            By creating an account, you agree to our Terms and
                            Privacy Policy.
                        </p>
                    </div>
                </div>
            </form>
        </div>
    );
}
