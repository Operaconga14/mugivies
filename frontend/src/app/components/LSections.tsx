import {
    ArrowRight,
    ArrowUpRight,
    Asterisk,
    Heart,
    Music,
    RulerDimensionLine,
} from "lucide-react";
import Link from "next/link";

export default function LSections() {
    return (
        <>
            {/* Mobile Design */}
            <div className="flex flex-col gap-7 md:hidden px-4 mb-3">
                {/* Section 1 */}
                <div className="bg-[var(--dead-green-1)] rounded-lg px-4 py-2">
                    <h1 className="text-green-500 font-bold text-[12px]">
                        OPPORTUNITIES THIS WEEK
                    </h1>
                    {/* Words One */}
                    <h1 className="text-lg font-bold mt-2">
                        Find your next stage
                    </h1>
                    <hr className="text-[var(--dead-green)]/40 mt-2" />
                    {/* Words Two */}
                    <h1 className="text-[12px] font-bold mt-3">
                        Indie folk acts &middot; The Lantern Room
                    </h1>
                    <p className="text-[var(--dead-green)] text-[11px] mt-2 ">
                        Live music &middot; Portland, OR
                    </p>
                    <hr className="text-[var(--dead-green)]/40 mt-2" />
                    {/* Word Three */}
                    <h1 className="text-[12px] font-bold mt-3">
                        Indie folk acts &middot; The Lantern Room
                    </h1>
                    <p className="text-[var(--dead-green)] text-[11px] mt-2 ">
                        Promoter opportunity &middot; Seattle
                    </p>
                    <div className="text-green-500 gap-1 text-[11px] mt-2 flex items-center">
                        <Link href={""}>Explore oppotunities</Link>
                        <ArrowRight width={13} />
                    </div>
                </div>

                {/* Section 2 */}
                <div className="bg-[var(--dead-green-1)] rounded-lg px-4 py-2">
                    <h1 className="text-green-500 font-normal text-[10px]">
                        BUILT FOR THE WHOLE INDUSTRY
                    </h1>
                    {/* Words One */}
                    <h1 className="text-[18px] font-bold mt-2">
                        One community. Every side of music.
                    </h1>

                    <div className="flex flex-col mt-5 gap-4">
                        <div className="flex gap-2">
                            <div className="flex gap-1 items-center font-semibold text-[var(--dead-green)]">
                                <Music width={15} />{" "}
                                <p className="text-[14px]">Artist</p>
                            </div>
                            <div className="flex gap-1 items-center font-semibold text-[var(--dead-green)]">
                                <RulerDimensionLine width={15} />{" "}
                                <p className="text-[14px]">Venues</p>
                            </div>
                            <div className="flex gap-1 items-center font-semibold text-[var(--dead-green)]">
                                <Asterisk width={15} />{" "}
                                <p className="text-[14px]">Promoters</p>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <div className="flex gap-1 items-center font-semibold text-[var(--dead-green)]">
                                <ArrowUpRight width={15} />{" "}
                                <p className="text-[14px]">Employers</p>
                            </div>
                            <div className="flex gap-1 items-center font-semibold text-[var(--dead-green)]">
                                <Heart width={15} />{" "}
                                <p className="text-[14px]">Fans</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Section 3 */}
                <div className="flex flex-col gap-3">
                    <h1 className="text-[20px] font-bold mt-2">
                        Turn connections into opportunities.
                    </h1>
                    <p className="text-[var(--dead-green)] text-[11px] mt-2 ">
                        Find gigs & work — explore performance opportunities and
                        music-industry roles.
                    </p>
                    <p className="text-[var(--dead-green)] text-[11px] mt-2 ">
                        Meet your people — connect with artists, venues and
                        collaborators.
                    </p>
                    <p className="text-[var(--dead-green)] text-[11px] mt-2 ">
                        Build your presence — share your work and grow your
                        profile.
                    </p>
                </div>

                <div className="bg-[var(--dead-green-1)] rounded-lg px-4 py-2">
                    <h1 className="text-green-500 font-bold text-[10px]">
                        HOW THE COMMUNITY WORKS
                    </h1>
                    <h1 className="text-lg font-bold mt-2">
                        Your next step, made simpler.
                    </h1>
                    {/* Step One */}
                    <div className="flex flex-col gap-1">
                        <h1 className="text-[14px] font-bold mt-2">
                            01 &middot; Create your profile
                        </h1>
                        <p className="text-[var(--dead-green)] text-[11px]">
                            Share your skills, portfolio, location and goals.
                        </p>
                    </div>
                    {/* Step Two */}
                    <div className="flex flex-col gap-1">
                        <h1 className="text-[14px] font-bold mt-2">
                            02 &middot; Discover opportunities
                        </h1>
                        <p className="text-[var(--dead-green)] text-[11px]">
                            Browse gigs, events, jobs and music professionals.
                        </p>
                    </div>
                    {/* Step Three */}
                    <div className="flex flex-col gap-1">
                        <h1 className="text-[14px] font-bold mt-2">
                            02 &middot; Connect directly{" "}
                            <span className="text-[var(--dead-green)]">
                                (coming soon)
                            </span>
                        </h1>
                        <p className="text-[var(--dead-green)] text-[11px]">
                            Message people and start a real conversation.
                        </p>
                    </div>
                </div>
                {/* Last Section */}
                <div className="flex-col flex gap-4">
                    <h1 className="text-[17px] font-bold mt-2">
                        A network for your side of music.
                    </h1>
                    <p className="text-[var(--dead-green)] text-[11px]">
                        Artists find stages. Venues find talent. Promoters build
                        lineups. Employers meet industry professionals. Fans
                        follow the music they love.
                    </p>
                    <Link
                        className="bg-green-600 h-10 flex items-center justify-center text-[12px] font-bold py-1.5 rounded-md"
                        href={"/auth/signup"}>
                        Join the community
                    </Link>
                </div>
            </div>
        </>
    );
}
