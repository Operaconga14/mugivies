"use client";
import { Button } from "@/lib/Button";
import Logo from "@/lib/Logo";
import { navMenu } from "@/utils/demoData";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function Header() {
    const [sideBarOpen, setSidebarOpen] = useState(false);
    return (
        <div className="flex px-2 md:px-5 justify-between items-center  py-4 h-13 w-screen">
            {/* Logo */}
            <Logo />

            {/* Mobile Menu */}
            <div className="md:hidden">
                <button onClick={() => setSidebarOpen(!sideBarOpen)}>
                    {!sideBarOpen ? <Menu /> : <X />}
                </button>

                {/* Menu */}
                {sideBarOpen && (
                    <div className="absolute left-0 px-5 top-14 z-50 backdrop-blur-md bg-[var(--dead-green-1)] py-5 w-screen text-gray-300">
                        <ul className="flex flex-col gap-3">
                            {navMenu.map((menu, i) => (
                                <li key={i}>
                                    <Link
                                        className="text-[14px]"
                                        href={menu.url}>
                                        {menu.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <div className="flex flex-col mt-3 gap-3">
                            <Link
                                className="bg-transparent text-white font-bold text-[14px] border border-green-500/40 text-center rounded-md py-1.5"
                                href={"/auth/login"}>
                                Log In
                            </Link>
                            <Link
                                className=" text-center rounded-md py-1.5 bg-green-500 text-white font-bold text-[14px]"
                                href={"/auth/signup"}>
                                Sign Up
                            </Link>
                        </div>
                    </div>
                )}
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex">
                <ul className="flex gap-3">
                    {navMenu.map((menu, i) => (
                        <li key={i}>
                            <Link
                                className="text-[14px] text-gray-400 hover:text-green-300"
                                href={menu.url}>
                                {menu.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="flex mt-3 gap-3 hidden md:flex">
                <Link
                    className="bg-transparent text-[14px] font-bold border border-green-500/40 text-center rounded-md py-1.5 w-20"
                    href={"/auth/login"}>
                    Log In
                </Link>
                <Link
                    className=" text-center text-[14px] font-bold rounded-md py-1.5 bg-green-700 w-30"
                    href={"/auth/signup"}>
                    Join Mugivies
                </Link>
            </div>
        </div>
    );
}
