import { useEffect, useState } from "react";

import { getDashboard } from "../services/dashboardService";

function Dashboard() {

    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        fetchDashboard();
    }, []);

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

    const stats = data.stats


    return (

        <div className="min-h-screen bg-slate-100">

            <div className="max-w-7xl mx-auto p-8">

                {/* HEADER */}

                <div className="mb-10">

                    <h1 className="text-4xl font-bold text-slate-800">
                        Career Copilot Dashboard
                    </h1>

                    <p className=" text-slate-500 mt-2">
                        Your AI powered career growth platform
                    </p>

                </div>

                {/* STATS */}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

                    <div className="bg-white rounded-xl shadow p-6">

                        <p className="text-slate-500">
                            ATS Score
                        </p>

                        <h2 className="text-4xl font-bold text-green-600 mt-2">

                            {stats.atsScore}
                        </h2>

                    </div>

                    <div className="bg-white rounded-xl shadow p-6">

                        <p className="text-slate-500 ">
                            Job Match
                        </p>

                        <h2 className="text-4xl font-bold text-blue-600">
                            {stats.matchScore}
                        </h2>

                    </div>


                    <div className="bg-white rounded-xl shadow p-6">

                        <p className="text-slate-500 ">
                            Interview Avg
                        </p>

                        <h2 className="text-4xl font-bold text-blue-600">
                            {stats.averageInterviewScore}
                        </h2>

                    </div>


                    <div className="bg-white rounded-xl shadow p-6">

                        <p className="text-slate-500 ">
                            Applications
                        </p>

                        <h2 className="text-4xl font-bold text-blue-600">
                            {stats.applications}
                        </h2>

                    </div>

                </div>

                {/* MAIN GRID */}

                <div className="grid lg:grid-cols-2 gap-8 mt-8">

                    {/* CAREER ROADMAP */}

                    <div className="bg-white rounded-xl shadow p-6">

                        <h2 className="text 2xl font-semibold mb-4">
                            Career Roadmap
                        </h2>

    
                        {data.resumes[4]
                            ?.careerRoadmap
                            ?.roadmap?.map(
                                (
                                    item,
                                    index
                                ) => (

                                    <div
                                        key={index}
                                        className="border-l-4 border-indigo-500 pl-4 py-3 mb-3"
                                    >

                                        <h3 className="font-semibold">
                                            Week {item.week}
                                        </h3>

                                        <p className="text-slate-600">
                                            {item.focus}
                                        </p>

                                    </div>

                                )
                            )}

                    </div>

                    {/* LATEST APPLICATIONS */}

                    <div className="bg-white rounded-xl shadow p-6">

                        <h2 className="text-2xl font-semibold mb-4">
                            Recent Applications
                        </h2>

                        {data.applications
                            .slice(0, 5)
                            .map(
                                (app) => (

                                    <div
                                        key={app._id} 
                                        className="flex justify-between border-b py-3"
                                    >
                                        <p className="font-semibold">
                                            {app.company}
                                        </p>
                                        
                                        <span className="bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full text-sm">
                                            {app.status}
                                        </span>
                                    </div>
                                )
                            )
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Dashboard;