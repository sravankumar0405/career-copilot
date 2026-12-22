
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { LogOut, UserRound, Menu, Search, Bell, LayoutDashboard, Briefcase, Map, FileText, User } from "lucide-react";
import { useState } from "react";

function Navbar() {
    const [toggle, setToggle] = useState(false);

    const { logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleToggle = () => {

        setToggle((prev => !prev));
    }

    const handleLogout = () => {
        logout();
        navigate("/", { replace: true });
    };

    const closeMenu = () => {

        setToggle(false);
    }

    return (
        <div className="relative">

            <nav className="bg-white sticky top-0 z-50 shrink-0 border-b border-slate-200 shadow-sm">

                <div className="max-w-screen-2xl mx-auto px-6 py-3.5 flex justify-between items-center">

                    {/* Logo */}
                    <div className="flex items-center gap-4">

                        <Link
                            to="/dashboard"
                            className="flex items-center gap-2.5 group"
                        >
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center shadow-md shadow-indigo-200 group-hover:scale-105 transition-transform">

                                <span className="text-white font-bold text-xl">
                                    C
                                </span>

                            </div>

                            <div>
                                <h1 className="text-xl font-bold tracking-tight text-slate-800">
                                    Career <span className="text-indigo-600">Copilot</span>
                                </h1>

                                <p className="text-[10px] text-slate-400 font-medium tracking-widest uppercase">
                                    Your Career Companion
                                </p>
                            </div>

                        </Link>

                    </div>

                    {/* HAM BURGER MENU FOR MOBILE RESPONSIVE */}

                    <button
                        onClick={handleToggle}
                        className="md:hidden center"
                    >
                        <Menu size={28} />

                    </button>



                    {/* Right Actions */}
                    <div className="hidden md:flex items-center gap-3">

                        <div className="hidden md:flex items-center bg-slate-100 rounded-xl px-4 py-2.5 gap-2">
                            <Search size={17} className="text-slate-400" />

                            <input
                                placeholder="Search..."
                                className="bg-transparent outline-none text-sm w-32"
                            />
                        </div>

                        <button className="relative p-2.5 rounded-xl hover:bg-slate-100 transition">
                            <Bell size={20} className="text-slate-600" />

                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
                        </button>



                        {/* Profile */}
                        <Link
                            to="/profile"
                            className={`hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-200 ${location.pathname === "/profile"
                                ? "bg-indigo-50 text-indigo-700"
                                : "text-slate-600 hover:bg-slate-100"
                                }`}
                        >
                            <UserRound size={18} />

                            <span className="text-sm font-semibold">
                                Profile
                            </span>
                        </Link>


                        {/* Divider */}
                        <div className="hidden sm:block h-8 w-px bg-slate-200"></div>


                        {/* Logout */}
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-100 hover:text-rose-700 border border-rose-100 transition-all duration-200 cursor-pointer"
                        >
                            <LogOut size={17} />

                            <span className="text-sm font-semibold">
                                Logout
                            </span>
                        </button>

                    </div>

                </div>

            </nav>


            {toggle && (

                <div className="md:hidden absolute right-0 bg-indigo-950 w-80 min-h-screen rounded-l-xl py-12 px-6 z-30">

                    <div className="flex flex-col gap-12 p-4">
                        {
                            [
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
                            ].map((item) => (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    onClick={closeMenu}
                                    className="text-white bg-slate-100/20 py-2 px-4 border-l-6 border-l-blue-400 rounded-lg text-xl font-semibold flex items-center gap-4"
                                >
                                    <item.icon />

                                    {item.name}

                                </NavLink>
                            ))
                        }
                    </div>
                    

                    {/* Logout */}
                    <div className="p-4">

                        <button
                        onClick={handleLogout}
                        className="flex items-center justify-center gap-4 py-2 px-4 rounded-lg  bg-slate-100/20 text-white"
                    >
                        <LogOut size={20} />

                        <span className="text-xl font-semibold">
                            Logout
                        </span>
                    </button>
                    </div>

                </div>
            )}

        </div>

    );
}

export default Navbar;
