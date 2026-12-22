import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { generateInterview } from "../services/interviewService";
import { toast } from "react-toastify";


function MockInterview() {
    const { id } = useParams();

    const [jobDescription, setJobDescription] = useState("");
    const [interview, setInterview] = useState(null);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handlegenerate = async () => {

        if (!jobDescription.trim()) {
            toast.success(
                "Job Description Required"
            )
            return;
        }

        try {
            setLoading(true);
            setError("");

            const data =
                await generateInterview(
                    id,
                    jobDescription
                );

            setInterview(data.interview);
            

        } catch (error) {
            setError(
                error?.response?.data?.message ||
                "Failed to generate interview"
            );
        } finally {

            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 py-10 px-4">

            <div className="max-w-6xl mx-auto">

                {/* HEADER */}

                <div className="mb-8">

                    <h1 className="text-4xl font-bold text-gray-800">
                        🤖 AI Mock Interview Generator
                    </h1>

                    <p className="text-gray-600 mt-2">
                        Generate personalized interview questions
                        based on your resume and target role.
                    </p>

                </div>

                {/* INPUT SECTION */}

                <div className="bg-white rounded-xl shadow-md p-6">

                    <h2 className="text-xl font-semibold mb-4">
                        Target Job Description
                    </h2>

                    <textarea
                        rows={10}
                        value={jobDescription}
                        onChange={(e) =>
                            setJobDescription(e.target.value)
                        }
                        placeholder="Paste the job description here..."
                        className="w-full rounded-lg border border-gray-300 p-4 text-sm text-gray-800 placeholder:text-gray-400 shadow-sm outline-none transition-all duration-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 hover:border-gray-400" />

                    <button
                        onClick={handlegenerate}
                        disabled={loading}
                        className="mt-6 bg-indigo-600 hover:bg-indigo-700 px-6 py-3 text-white rounded-lg font-medium transition cursor-pointer"
                    >
                        {loading
                            ? "Generating Questions..."
                            : "Generate Interview Question"}

                    </button>
                </div>

                {/* ERROR */}

                {error  &&  (
                    <div className="mt-6 text-red-700 bg-red-100 rounded-lg">
                        {error}
                    </div>
                )}

                {/* INTERVIEW QUESTIONS */}

                {interview && (

                    <div className="mt-8 space-y-6">

                        {/* TECHNICAL QUESTIONS */}

                        <div className="bg-white rounded-xl shadow-md p-6">

                            <h2 className="text-2xl font-bold text-blue-600 mb-4">
                                💻 Technical Questions
                            </h2>

                            <ul className="space-y-3">
                                {interview.technicalQuestions.map(
                                    (item, index) => (
                                        <li
                                            key={index}
                                            className="bg-blue-50 p-4 rounded-lg"
                                        >
                                            <span className="font-semibold">

                                                {index + 1}.

                                            </span>{" "}
                                            {item.question}
                                        </li>
                                    )
                                )}

                            </ul>

                        </div>

                        {/* BEHAVIOURAL QUESTIONS */}

                        <div className="bg-white rounded-xl shadow-md p-6">

                            <h2 className="text-2xl font-bold text-green-600 mb-4">
                                🤝 Behavioral Questions
                            </h2>

                            <ul className="space-y-3">

                                {interview.behavioralQuestions.map(
                                    (item, index) => (
                                        <li
                                            key={index}
                                            className="bg-green-50 p-4 rounded-lg"
                                        >
                                            <span className="font-semibold">

                                                {index + 1}.

                                            </span>{" "}
                                            {item.question}
                                        </li>
                                    )
                                )}

                            </ul>

                        </div>

                        {/* HR QUESTIONS */}

                        <div className="bg-white rounded-xl shadow-md p-6">

                            <h2 className="text-2xl font-bold text-purple-600 mb-4">
                                🧑‍💼 HR Questions
                            </h2>

                            <ul className="space-y-3">

                                {interview.hrQuestions.map(
                                    (item, index) => (
                                        <li
                                            key={index}
                                            className="bg-purple-50 p-4 rounded-lg"
                                        >
                                            <span className="font-semibold">

                                                {index + 1}.

                                            </span>{" "}
                                            {item.question}
                                        </li>
                                    )
                                )}

                            </ul>

                        </div>
                        
                        {/* START INTERVIEW BUTTON */}

                        <Link
                            to={`/interview-session/${id}`}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-lg"
                        >
                            Start Interview Session
                        </Link>

                    </div>
                )}

            </div>

        </div>
    );
}

export default MockInterview;