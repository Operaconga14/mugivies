import { Button } from "@/lib/Button";
import Link from "next/link";

export default function NotFound() {
    return (
        <div className="flex flex-col h-screen w-screen px-5 md:px-0 justify-center items-center gap-5">
            <div className="bg-green-300/20 px-2 py-1 rounded-full">
                <p className="text-[11px] text-green-500/50 font-bold">
                    PAGE NOT FOUND
                </p>
            </div>
            <h1 className="text-[50px] md:text-[150px] font-bold">404</h1>

            <div className="flex gap-5 flex-col items-center justify-center w-fit md:w-150">
                <h1 className="font-bold text-[20px] md:text-3xl">
                    We couldn't find that page
                </h1>
                <p className="text-center text-gray-400 text-[12px] md:text-sm">
                    The link may be broken, or the page may have been <br></br>{" "}
                    moved, Let's get you back on track
                </p>
                <Link
                    href={"/"}
                    className="text-[12px] bg-green-800 px-2 py-2 rounded-md font-bold">
                    Back to home
                </Link>
                <div className="flex gap-1 text-[12px]">
                    <p className="text-gray-400">still stuck?</p>{" "}
                    <p className="text-green-300">Contact support</p>
                </div>
            </div>
        </div>
    );
}
