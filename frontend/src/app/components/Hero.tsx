import Link from "next/link";

export default function Hero() {
    return (
        <div className="flex w-screen h-130 items-top  ">
            <div className="flex flex-col md:flex-row gap-60 justify-center items-center px-5 md:px-10 lg:px-30">
                {/* Left Content */}
                <div className="flex flex-col gap-3">
                    <h1 className="text-green-500 font-semibold text-[9px] lg:text-[14px]">
                        THE GLOBAL MUSIC COMMUNITY
                    </h1>
                    <h1 className="text-[30px] md:text-[40px] lg:text-[65px] font-[900]">
                        Make your next move in{" "}
                        <span className="md:block">music.</span>
                    </h1>
                    <p className="text-[var(--dead-green)] text-[13px] md:text-[16px] lg:text-[20px] ">
                        Find your people, your next stage and your place in the
                        music industry — all{" "}
                        <span className="inline md:block">
                            in one community.
                        </span>
                    </p>

                    <div className="flex-col md:flex-row flex gap-3">
                        <Link
                            className="bg-green-600 md:w-50 h-10 flex items-center justify-center text-[12px] font-bold py-1.5 rounded-md"
                            href={"/auth/signup"}>
                            Join MuGivies
                        </Link>
                        <Link
                            className="bg-[var(--background-accent)] md:w-50 h-10 flex items-center justify-center text-[12px] font-bold text-center py-1.5 rounded-md"
                            href={"/auth/signup"}>
                            Explore the community
                        </Link>
                    </div>
                    <div className="">
                        <h1 className="text-[var(--dead-green)] text-[12px] lg:text-[15px] ">
                            For artist &middot; venues &middot; employers
                            &middot; fans
                        </h1>
                    </div>
                </div>
                {/* Right Content */}
                <div className="hidden lg:flex flex-1 gap-12 h-85 w-fit flex flex-col bg-[var(--dead-green-1)] rounded-lg px-10 py-7">
                    <h1 className="text-green-500 font-bold text-[9px] lg:text-[14px]">
                        A COMMUNITY THAT MOVES WITH YOU
                    </h1>
                    <div className="flex flex-col gap-2">
                        <h1 className="text-[30px] font-[900]">
                            More than a profile. A way{" "}
                            <span className="md:block">forward.</span>
                        </h1>
                        <p className="text-[var(--dead-green)] text-[13px] md:text-[16px] ">
                            Discover independent artists and opportunities
                            across the{" "}
                            <span className="inline md:block">
                                in one community.music ecosystem.
                            </span>
                        </p>
                    </div>
                    <div className="flex gap-4">
                        <h1 className="text-[var(--dead-green)]">DISCOVER</h1>
                        <h1 className="text-[var(--dead-green)]">CONNECT</h1>
                        <h1 className="text-[var(--dead-green)]">CREATE</h1>
                    </div>
                </div>
            </div>
        </div>
    );
}
