import { useEffect, useState } from "react";

import { getDashboard } from "../services/dashboardService";
import { getProfile } from "../services/ProfileService";

import {
    FileText,
    Briefcase,
    Brain,
    Target,
    TrendingUp,
    Plus,
    ArrowUpRight,
    Sparkles,
    ChevronRight,
} from "lucide-react";

import { Link } from "react-router-dom";

function Dashboard() {

    const [profileName, setProfileName] = useState("");
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        fetchProfile();
        fetchDashboard();
    }, []);

    const fetchProfile =
        async () => {

            const response = await getProfile();

            const user = response.user || response;

            setProfileName(user.name || "");

        }

    const fetchDashboard =
        async () => {

            try {

                const response = await getDashboard();

                setData(response);

            } catch (error) {

                console.log(error)

            } finally {

                setLoading(false);
            }
        };

    if (loading) {

        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mx-auto" />

                    <p className="mt-4 text-slate-500 font-medium">
                        Preparing your dashboard...
                    </p>
                </div>
            </div>
        );
    }

    const stats = data.stats || {};

    const resumes = data.resumes || [];
    const applications = data.applications || [];

    const roadmap =
        resumes[resumes.length - 1]
        ?.careerRoadmap?.roadmap || [];

    const score = Number(stats.atsScore) || 0;
    const matchScore = Number(stats.matchScore) || 0;
    const interviewScore =
        Number(stats.averageInterviewScore) || 0;

    const statCards = [

        {
            title: "ATS Resume Score",
            value: score,
            suffix: "%",
            icon: FileText,
            color: "text-indigo-600",
            bg: "bg-indigo-50",
            progress: score
        },

        {
            title: "Job Match Score",
            value: matchScore,
            suffix: "%",
            icon: Target,
            color: "text-blue-600",
            bg: "bg-blue-50",
            progress: matchScore
        },

        {
            title: "Interview Average",
            value: interviewScore,
            suffix: "%",
            icon: Brain,
            color: "text-purple-600",
            bg: "bg-purple-50",
            progress: interviewScore
        },

        {
            title: "Applications",
            value: stats.applications || 0,
            suffix: "",
            icon: Briefcase,
            color: "text-emerald-600",
            bg: "bg-emerald-50",
            progress: null
        }

    ];


    return (

        // <div className="min-h-screen bg-slate-100">

        //     <div className="max-w-7xl mx-auto p-8">

        //         {/* HEADER */}

        //         {/* <div className="flex justify-between items-center mb-10">

        //             <div>
        //                 <h1 className="text-2xl md:text-4xl font-bold  text-slate-900">
        //                     Welcome back! {''}
        //                     <span className="text-indigo-600 ">
        //                         {profileName}
        //                     </span> {''}
        //                     👋
        //                 </h1>

        //                 <h2 className="text-xl md:text-3xl font-bold text-blue-600 mt-6">
        //                     Career Copilot Dashboard
        //                 </h2>

        //                 <p className=" text-slate-500 mt-2">
        //                     Your AI powered career growth platform
        //                 </p>
        //             </div>




        //         </div> */}

        //         <header className="bg-white border-b border-slate-200 sticky top-0 z-20">

        //             <div className="px-5 md:px-8 py-4 flex items-center justify-between">

        //                 <div className="flex items-center gap-3">

        //                     <button className="lg:hidden text-slate-600">
        //                         <Menu size={24} />
        //                     </button>

        //                     <div>
        //                         <h2 className="font-semibold text-slate-800">
        //                             Dashboard
        //                         </h2>

        //                         <p className="text-xs text-slate-400 hidden sm:block">
        //                             Overview of your career progress
        //                         </p>
        //                     </div>

        //                 </div>

        //                 <div className="flex items-center gap-3 md:gap-5">

        //                     <div className="hidden md:flex items-center bg-slate-100 rounded-xl px-4 py-2.5 gap-2">
        //                         <Search size={17} className="text-slate-400" />

        //                         <input
        //                             placeholder="Search..."
        //                             className="bg-transparent outline-none text-sm w-32"
        //                         />
        //                     </div>

        //                     <button className="relative p-2.5 rounded-xl hover:bg-slate-100 transition">
        //                         <Bell size={20} className="text-slate-600" />

        //                         <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
        //                     </button>

        //                     <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700">
        //                         <UserRound size={21} />
        //                     </div>

        //                 </div>

        //             </div>

        //         </header>

        //         {/* STATS */}

        //         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        //             <div className="bg-white rounded-xl shadow p-6">

        //                 <p className="text-slate-500">
        //                     ATS Score
        //                 </p>

        //                 <h2 className="text-4xl font-bold text-green-600 mt-2">

        //                     {stats.atsScore}
        //                 </h2>

        //             </div>

        //             <div className="bg-white rounded-xl shadow p-6">

        //                 <p className="text-slate-500 ">
        //                     Job Match
        //                 </p>

        //                 <h2 className="text-4xl font-bold text-blue-600">
        //                     {stats.matchScore}
        //                 </h2>

        //             </div>


        //             <div className="bg-white rounded-xl shadow p-6">

        //                 <p className="text-slate-500 ">
        //                     Interview Avg
        //                 </p>

        //                 <h2 className="text-4xl font-bold text-blue-600">
        //                     {stats.averageInterviewScore}
        //                 </h2>

        //             </div>


        //             <div className="bg-white rounded-xl shadow p-6">

        //                 <p className="text-slate-500 ">
        //                     Applications
        //                 </p>

        //                 <h2 className="text-4xl font-bold text-blue-600">
        //                     {stats.applications}
        //                 </h2>

        //             </div>

        //         </div>

        //         {/* MAIN GRID */}

        //         <div className="grid lg:grid-cols-2 gap-8 mt-8">

        //             {/* CAREER ROADMAP */}

        //             <div className="bg-white rounded-xl shadow p-6">

        //                 <h2 className="text 2xl font-semibold mb-4">
        //                     Career Roadmap
        //                 </h2>


        //                 {data.resumes[4]
        //                     ?.careerRoadmap
        //                     ?.roadmap?.map(
        //                         (
        //                             item,
        //                             index
        //                         ) => (

        //                             <div
        //                                 key={index}
        //                                 className="border-l-4 border-indigo-500 pl-4 py-3 mb-3"
        //                             >

        //                                 <h3 className="font-semibold">
        //                                     Week {item.week}
        //                                 </h3>

        //                                 <p className="text-slate-600">
        //                                     {item.focus}
        //                                 </p>

        //                             </div>

        //                         )
        //                     )}

        //             </div>

        //             {/* LATEST APPLICATIONS */}

        //             <div className="bg-white rounded-xl shadow p-6">

        //                 <h2 className="text-2xl font-semibold mb-4">
        //                     Recent Applications
        //                 </h2>

        //                 {data.applications
        //                     .slice(0, 5)
        //                     .map(
        //                         (app) => (

        //                             <div
        //                                 key={app._id}
        //                                 className="flex justify-between border-b py-3"
        //                             >
        //                                 <p className="font-semibold">
        //                                     {app.company}
        //                                 </p>

        //                                 <span className="bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full text-sm">
        //                                     {app.status}
        //                                 </span>
        //                             </div>
        //                         )
        //                     )
        //                 }
        //             </div>
        //         </div>
        //     </div>
        // </div>

        <main className="min-h-screen bg-slate-100 ">

            {/* DASHBOARD BODY */}

            <div className="p-5 md:p-8 max-w-7xl mx-auto">

                {/* WELCOME SECTION */}

                <section className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-5">

                    <div>

                        <div className="flex items-center gap-2 text-indigo-600 text-sm font-semibold mb-2">
                            <Sparkles size={16} />
                            YOUR CAREER OVERVIEW
                        </div>

                        <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
                            Welcome back! {''}
                            <span className="text-indigo-600 ">
                                {profileName}
                            </span> {''}
                            👋
                        </h1>

                        <p className="text-slate-500 mt-2">
                            Track your progress and take the next step towards your dream career.
                        </p>

                    </div>

                    <Link
                        to="/upload-resume"
                        className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl font-medium shadow-lg shadow-indigo-200 transition-all duration-300 hover:-translate-y-1 cursor-pointer">

                        <Plus size={19} />

                        Upload Resume

                    </Link>

                </section>


                {/* STAT CARDS */}

                <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

                    {statCards.map((item, index) => {

                        const Icon = item.icon;

                        return (

                            <div
                                key={item.title}
                                style={{
                                    animationDelay: `${index * 100}ms`
                                }}
                                className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 animate-[fadeIn_0.6s_ease-out_both]"
                            >

                                <div className="flex items-center justify-between">

                                    <div className={`w-12 h-12 rounded-xl ${item.bg} ${item.color} flex items-center justify-center`}>
                                        <Icon size={23} />
                                    </div>

                                    <ArrowUpRight
                                        size={19}
                                        className="text-slate-300"
                                    />

                                </div>

                                <p className="text-sm text-slate-500 mt-5">
                                    {item.title}
                                </p>

                                <h2 className="text-3xl font-bold text-slate-900 mt-1">
                                    {item.value}
                                    {item.suffix}
                                </h2>

                                {item.progress !== null && (

                                    <div className="mt-4">

                                        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">

                                            <div
                                                className={`h-full rounded-full transition-all duration-1000 ${index === 0
                                                    ? "bg-indigo-500"
                                                    : index === 1
                                                        ? "bg-blue-500"
                                                        : "bg-purple-500"
                                                    }`}
                                                style={{
                                                    width: `${Math.min(100, Math.max(0, item.progress))}%`
                                                }}
                                            />

                                        </div>

                                    </div>

                                )}

                            </div>
                        );

                    })}

                </section>


                {/* CAREER PERFORMANCE */}

                <section className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">

                    {/* ATS SCORE */}

                    <div className="xl:col-span-1 bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">

                        <div className="flex justify-between items-center mb-6">

                            <h2 className="font-bold text-slate-800">
                                Resume Performance
                            </h2>

                            <FileText
                                size={20}
                                className="text-indigo-500"
                            />

                        </div>

                        <div className="flex justify-center py-4">

                            <div
                                className="w-40 h-40 rounded-full flex items-center justify-center relative"
                                style={{
                                    background: `conic-gradient(#6366f1 ${Math.min(100, Math.max(0, score)) * 3.6}deg, #e2e8f0 0deg)`
                                }}
                            >

                                <div className="w-32 h-32 bg-white rounded-full flex flex-col items-center justify-center">

                                    <span className="text-4xl font-bold text-slate-800">
                                        {score}
                                    </span>

                                    <span className="text-xs text-slate-400">
                                        Out of 100
                                    </span>

                                </div>

                            </div>

                        </div>

                        <p className="text-center text-sm text-slate-500 mt-3">
                            Your latest ATS resume score
                        </p>

                    </div>


                    {/* JOB MATCH */}

                    <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">

                        <div className="flex items-center justify-between mb-7">

                            <div>
                                <h2 className="font-bold text-slate-800">
                                    Career Performance
                                </h2>

                                <p className="text-sm text-slate-400 mt-1">
                                    Your AI career analytics
                                </p>
                            </div>

                            <TrendingUp
                                size={22}
                                className="text-emerald-500"
                            />

                        </div>

                        <div className="space-y-7">

                            {[
                                {
                                    label: "Job Match Score",
                                    value: matchScore,
                                    color: "bg-blue-500"
                                },
                                {
                                    label: "Interview Performance",
                                    value: interviewScore,
                                    color: "bg-purple-500"
                                },
                                {
                                    label: "ATS Resume Score",
                                    value: score,
                                    color: "bg-indigo-500"
                                }
                            ].map((item) => (

                                <div key={item.label}>

                                    <div className="flex justify-between mb-2">

                                        <span className="text-sm font-medium text-slate-600">
                                            {item.label}
                                        </span>

                                        <span className="text-sm font-bold text-slate-800">
                                            {item.value}%
                                        </span>

                                    </div>

                                    <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden">

                                        <div
                                            className={`${item.color} h-full rounded-full transition-all duration-1000`}
                                            style={{
                                                width: `${Math.min(100, Math.max(0, item.value))}%`
                                            }}
                                        />

                                    </div>

                                </div>

                            ))}

                        </div>

                        <div className="mt-7 p-4 rounded-xl bg-indigo-50 flex gap-3">

                            <Sparkles
                                className="text-indigo-600 shrink-0"
                                size={20}
                            />

                            <p className="text-sm text-indigo-800">
                                Keep improving your resume and interview skills to increase your career readiness.
                            </p>

                        </div>

                    </div>

                </section>


                {/* ROADMAP + APPLICATIONS */}

                <section className="grid grid-cols-1 xl:grid-cols-2 gap-6">

                    {/* CAREER ROADMAP */}

                    <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">

                        <div className="flex items-center justify-between mb-6">

                            <div>
                                <h2 className="text-lg font-bold text-slate-800">
                                    Career Roadmap
                                </h2>

                                <p className="text-sm text-slate-400 mt-1">
                                    Your AI-generated learning journey
                                </p>
                            </div>

                            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
                                <Target size={21} />
                            </div>

                        </div>

                        {roadmap.length > 0 ? (

                            <div className="space-y-5">

                                {roadmap.map((item, index) => (

                                    <div
                                        key={index}
                                        className="flex gap-4 group"
                                    >

                                        <div className="flex flex-col items-center">

                                            <div className="w-9 h-9 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-semibold text-sm group-hover:bg-indigo-600 group-hover:text-white transition">
                                                {index + 1}
                                            </div>

                                            {index !== roadmap.length - 1 && (
                                                <div className="w-0.5 h-full min-h-8 bg-indigo-100 mt-2" />
                                            )}

                                        </div>

                                        <div className="pb-3">

                                            <h3 className="font-semibold text-slate-800">
                                                Week {item.week}
                                            </h3>

                                            <p className="text-sm text-slate-500 mt-1 leading-relaxed">
                                                {item.focus}
                                            </p>

                                        </div>

                                    </div>

                                ))}

                            </div>

                        ) : (

                            <div className="py-10 text-center">

                                <Target
                                    size={35}
                                    className="mx-auto text-slate-300"
                                />

                                <p className="text-slate-500 mt-3">
                                    No career roadmap available yet.
                                </p>

                            </div>

                        )}

                    </div>


                    {/* RECENT APPLICATIONS */}

                    <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">

                        <div className="flex items-center justify-between mb-6">

                            <div>
                                <h2 className="text-lg font-bold text-slate-800">
                                    Recent Applications
                                </h2>

                                <p className="text-sm text-slate-400 mt-1">
                                    Track your job applications
                                </p>
                            </div>

                            <Briefcase
                                size={21}
                                className="text-indigo-500"
                            />

                        </div>

                        {applications.length > 0 ? (

                            <div className="space-y-4">

                                {applications.slice(0, 5).map((app) => {

                                    const statusStyles = {

                                        Applied: "bg-blue-50 text-blue-600",

                                        Interview: "bg-purple-50 text-purple-600",

                                        Rejected: "bg-red-50 text-red-600",

                                        Offer: "bg-emerald-50 text-emerald-600"

                                    };

                                    return (

                                        <div
                                            key={app._id}
                                            className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4 last:border-0 last:pb-0"
                                        >

                                            <div className="flex items-center gap-3 min-w-0">

                                                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 shrink-0">
                                                    <Briefcase size={19} />
                                                </div>

                                                <div className="min-w-0">

                                                    <h3 className="font-semibold text-sm text-slate-800 truncate">
                                                        {app.company}
                                                    </h3>

                                                    <p className="text-xs text-slate-400 mt-1 truncate">
                                                        {app.role}
                                                    </p>

                                                </div>

                                            </div>

                                            <span
                                                className={`text-xs px-3 py-1.5 rounded-full font-semibold whitespace-nowrap ${statusStyles[app.status] ||
                                                    "bg-slate-100 text-slate-600"
                                                    }`}
                                            >
                                                {app.status || "Pending"}
                                            </span>

                                        </div>

                                    );

                                })}

                            </div>

                        ) : (

                            <div className="py-10 text-center">

                                <Briefcase
                                    size={35}
                                    className="mx-auto text-slate-300"
                                />

                                <p className="text-slate-500 mt-3">
                                    No applications added yet.
                                </p>

                            </div>

                        )}

                    </div>

                </section>


                {/* QUICK ACTIONS */}

                <section className="mt-8">

                    <h2 className="text-lg font-bold text-slate-800 mb-5">
                        Quick Actions
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

                        {[
                            {
                                title: "Analyze Resume",
                                description: "Improve your ATS score",
                                icon: FileText,
                                color: "bg-indigo-100 text-indigo-600"
                            },
                            {
                                title: "Match a Job",
                                description: "Check your job compatibility",
                                icon: Target,
                                color: "bg-blue-100 text-blue-600"
                            },
                            {
                                title: "Practice Interview",
                                description: "Prepare with AI interviews",
                                icon: Brain,
                                color: "bg-purple-100 text-purple-600"
                            }
                        ].map((item) => {

                            const Icon = item.icon;

                            return (

                                <button
                                    key={item.title}
                                    className="bg-white border border-slate-100 rounded-2xl p-5 flex items-center gap-4 text-left hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
                                >

                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.color}`}>
                                        <Icon size={23} />
                                    </div>

                                    <div className="flex-1">

                                        <h3 className="font-semibold text-slate-800">
                                            {item.title}
                                        </h3>

                                        <p className="text-xs text-slate-400 mt-1">
                                            {item.description}
                                        </p>

                                    </div>

                                    <ChevronRight
                                        size={19}
                                        className="text-slate-300 group-hover:text-indigo-600 transition"
                                    />

                                </button>

                            );

                        })}

                    </div>

                </section>

            </div>

        </main>
    )
}

export default Dashboard;