import { useState } from "react";
import { useParams } from "react-router-dom";

import { generateCareerRoadmap } from "../services/careerRoadmapService";
import { toast } from "react-toastify";

function CareerRoadmap() {
    const { id } = useParams();

    const [targetRole, setTargetRole] = useState("");
    const [roadmap, setRoadmap] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleGenerate = async () => {

        if (!targetRole.trim()) {
            toast.success(
                "Please Enter the Taget Role"
            )
            return;
        }

        try {

            setLoading(true);
            setError("");

            const data = await generateCareerRoadmap(
                id,
                targetRole
            );

            setRoadmap(
                data.roadmap
            );

            console.log(roadmap);


        } catch (error) {

            setError(
                error?.response?.data?.message ||
                "Failed to generate roadmap"
            );

        } finally {

            setLoading(false)
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 py-10 px-6">

            <div className="max-w-6xl mx-auto">

                {/* HEADER */}

                <div className="mb-8">

                    <h1 className="text-4xl text-bold text-slate-800">
                        Career Roadmap Generator
                    </h1>

                    <p className="text-slate-500 mt-2">
                        Generate a personalized learning roadmap
                    </p>

                </div>

                {/* INPUT */}

                <div className="bg-white rounded-xl shadow-md p-6">

                    <h2 className="text-xl font-semibold mb-4">
                        Target Role
                    </h2>

                    <input
                        type="text"
                        value={targetRole}
                        placeholder="Example: Full Stack Developer, Frontend Developer"
                        onChange={(e) =>
                            setTargetRole(
                                e.target.value
                            )
                        }
                        className="w-full border border-slate-300 p-4  rounded-lg outline-none"
                    />

                    <button
                        onClick={handleGenerate}
                        disabled={loading}
                        className={`mt-5 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg cursor-pointer `}
                    >
                        {loading
                            ? "Generating..."
                            : "Generate Roadmap"
                        }
                    </button>
                </div>

                {/* ERROR */}

                {error && (
                    <div className="mt-6 bg-red-100 text-red-600 p-4 rounded-lg">
                        {error}
                    </div>
                )}

                {/* RESULTS */}

                {roadmap && (
                    <div className="mt-8 space-y-6">

                        {/* TARGET ROLE */}

                        <div className="bg-white rounded-xl shadow p-6">

                            <h2 className="text-xl font-semibold">
                                Target Role
                            </h2>

                            <p className="mt-2 text-indigo-600 font-medium">
                                {
                                    roadmap.targetRole
                                }
                            </p>

                        </div>

                        {/* MISSING SKILLS */}

                        <div className=" bg-white rounded-xl shadow p-6 ">

                            <h2 className="text-xl font-bold text-red-600 mb-4">
                                Missing Skills
                            </h2>

                            <div className="flex flex-wrap gap-3">

                                {roadmap.missingSkills.map(
                                    (
                                        skill,
                                        index
                                    ) => (

                                        <span
                                            key={index}
                                            className="bg-red-100 text-red-600 px-4 py-2 rounded-full"
                                        >
                                            {skill}
                                        </span>

                                    )
                                )}

                            </div>

                        </div>

                        {/* ROADMAP */}

                        <div className=" space-y-4 bg-white shadow p-8 rounded-lg mt-8">

                            <h2 className="text-2xl font-bold text-blue-600 mb-4">
                                Career Road Map
                            </h2>

                            {roadmap.roadmap.map(
                                (
                                    item,
                                    index
                                ) => (

                                    <div
                                        key={index}
                                        className="bg-slate-100 rounded-xl shadow p-6 border-1-4 border-indigo-500"
                                    >

                                        <h3 className="font-bold text-indigo-600 text-lg">
                                            | Week  {item.week} |
                                        </h3>

                                        <p className="mt-2 text-slate-700">
                                            {item.focus}
                                        </p>

                                    </div>
                                )
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default CareerRoadmap;