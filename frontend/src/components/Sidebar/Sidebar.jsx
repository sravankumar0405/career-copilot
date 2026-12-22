
import { NavLink } from "react-router-dom";

import {
    LayoutDashboard,
    FileText,
    Briefcase,
    Sparkles,
    User,
    Map,
    ArrowUpRight
} from "lucide-react";

function Sidebar() {

    const menuItems = [
        {
            name: "Dashboard",
            path: "/dashboard",
            icon: LayoutDashboard
        },
        {
            name: "My Resumes",
            path: "/my-resumes",
            icon: FileText
        },
        {
            name: "Applications",
            path: "/applications",
            icon: Briefcase
        },
        {
            name: "Career Roadmap",
            path: "/career-roadmap/:id",
            icon: Map
        },
        {
            name: "Profile",
            path: "/profile",
            icon: User
        }
    ];

    return (

        <aside className="hidden md:block w-64 shrink-0 bg-[#111827] h-full overflow-y-auto border-r border-slate-800 flex flex-col">

            <div className="p-5 flex-1">

                {/* Menu Heading */}
                <div className="mb-6 px-3">

                    <p className="text-[11px] font-bold uppercase tracking-[2px] text-slate-500">
                        Main Menu
                    </p>

                </div>


                {/* Navigation Links */}
                <nav className="space-y-2">

                    {menuItems.map((link) => {

                        const Icon = link.icon;

                        return (

                            <NavLink
                                key={link.path}
                                to={link.path}
                                end={link.path === "/career-roadmap"}
                                className={({ isActive }) =>

                                    `relative flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group ${
                                        isActive
                                            ? "bg-indigo-600 text-white shadow-lg shadow-indigo-950/40"
                                            : "text-slate-400 hover:bg-slate-800 hover:text-white"
                                    }`
                                }
                            >

                                {({ isActive }) => (

                                    <>

                                        {/* Active Indicator */}
                                        {isActive && (
                                            <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-indigo-300"></span>
                                        )}

                                        <Icon
                                            size={19}
                                            strokeWidth={2}
                                            className="shrink-0"
                                        />

                                        <span>
                                            {link.name}
                                        </span>

                                        {isActive && (
                                            <ArrowUpRight
                                                size={16}
                                                className="ml-auto text-indigo-200"
                                            />
                                        )}

                                    </>
                                )}

                            </NavLink>

                        );
                    })}

                </nav>


                {/* Growth Card */}
                <div className="mt-12">

                    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 p-5 shadow-xl shadow-indigo-950/30">

                        {/* Decorative Background */}
                        <div className="absolute -right-8 -top-8 w-28 h-28 rounded-full bg-white/10"></div>

                        <div className="absolute -right-4 -bottom-10 w-24 h-24 rounded-full bg-white/10"></div>


                        {/* Card Content */}
                        <div className="relative z-10">

                            <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/20 border border-white/20">

                                <Sparkles
                                    size={21}
                                    className="text-white"
                                />

                            </div>


                            <h3 className="text-white font-bold text-base mt-4">
                                Keep Growing!
                            </h3>


                            <p className="text-indigo-100 text-xs mt-2 leading-relaxed">
                                Improve your skills and get closer to your dream job.
                            </p>


                            <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-white">

                                <span>
                                    Stay motivated
                                </span>

                                <ArrowUpRight size={15} />

                            </div>

                        </div>

                    </div>

                </div>

            </div>


            {/* Sidebar Footer */}
            <div className="border-t border-slate-800 p-5">

                <p className="text-xs text-slate-500 text-center">
                    © 2026 Career Copilot
                </p>

                <p className="text-[10px] text-slate-600 text-center mt-1">
                    Built for your career growth
                </p>

            </div>

        </aside>

    );
}

export default Sidebar;
