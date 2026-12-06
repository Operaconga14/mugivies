"use client";
import Link from "next/link";
import { useState } from "react";

export default function Signup() {
    const [accountType, setAccountType] = useState("");

    return (
        <div className="bg-[var(--form-bg)]/30 h-fit w-75 md:w-105 rounded-md px-5 py-5">
            <div className="flex inline">
                <h1 className="font-[900] text-lg">
                    MuGivies <span>&middot;</span>
                </h1>
                <h1 className="text-2xl font-bold">Find your people.</h1>
                <p className="text-[12px] mt-1 text-[var(--dead-green)]">
                    Create an account for your music journey
                </p>
            </div>
            {/* Form */}
            <form>
                <div className="grid grid-cols-1 gap-3 mt-4">
                    {/* Full Name */}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="name" className="font-semibold">
                            Full name
                        </label>
                        <input
                            name="name"
                            type="text"
                            placeholder="John Jay"
                            className="border border-[var(--green-accent)]/35 text-white/40 py-2 px-2 rounded-lg bg-[var(--input-green)] focus:outline-none focus:border-green-500/30 placeholder-[var(--dead-green)]"
                        />
                    </div>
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
                    {/* USername */}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="username" className="font-semibold">
                            Usernanme
                        </label>
                        <input
                            name="username"
                            type="text"
                            placeholder="Choose a username"
                            className="border border-[var(--green-accent)]/35 text-white/40 py-2 px-2 rounded-lg bg-[var(--input-green)] focus:outline-none focus:border-green-500/30 placeholder-[var(--dead-green)]"
                        />
                    </div>
                    {/* Account Type */}
                    <div className="">
                        <label htmlFor="accountType" className="font-semibold">
                            I'm here as a...
                        </label>
                        <div className="grid grid-cols-3 gap-3 mt-2">
                            <button
                                type="button"
                                className={`border border-[var(--green-accent)] font-semibold text-sm py-2 px-3 w-fit bg-[var(--input-green)] rounded-sm ${accountType === "musician" ? "bg-green-600" : ""}`}
                                onClick={() => setAccountType("musician")}>
                                Musician
                            </button>
                            <button
                                type="button"
                                className={`border border-[var(--green-accent)] font-semibold text-sm py-2 px-3 w-fit bg-[var(--input-green)] rounded-sm ${accountType === "music_lover" ? "bg-green-600" : ""}`}
                                onClick={() => setAccountType("music_lover")}>
                                Music lover
                            </button>
                            <button
                                type="button"
                                className={`border border-[var(--green-accent)] font-semibold text-sm py-2 px-3 w-fit bg-[var(--input-green)] rounded-sm ${accountType === "music_merchant" ? "bg-green-600" : ""}`}
                                onClick={() => {
                                    setAccountType("music_merchant");
                                }}>
                                Music merchant
                            </button>
                        </div>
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
                        Create Account
                    </button>
                    {/* Terms and Login link */}
                    <div className="grid grid-cols-1 gap-2">
                        <p className="text-[13px] font-semibold text-[var(--dead-green-3)]">
                            Already have an account?
                            <Link
                                href={"/login"}
                                className="text-[var(--secondary)]/80">
                                {" "}
                                Sign in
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
