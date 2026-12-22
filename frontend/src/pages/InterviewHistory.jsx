import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { getInterviewHistory } from "../services/interviewHistory";
import { toast } from "react-toastify";

function InterviewHistory() {
    const { id } = useParams();

    const [summary, setSummary] = useState(null);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {

        try {
            const data = await getInterviewHistory(id);

            setSummary(data.summary);

            setHistory(data.history);

        } catch (error) {
            console.log(error);

        } finally {

            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex item-center justify-center">

                <h2 className="text-xl font-semibold">
                    Loading History...
                </h2>
            </div>
        );
    }


    return (
        <div className="min-h-screen bg-slate-100 py-10 px-6">

            <div className="max-w-7xl mx-auto">

                {/* HEADER */}

                <div className="mb-8">

                    <h1 className="text-4xl font-bold text-gray-800">
                        Interview Performance
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Track your Interview Preparation progress
                    </p>

                </div>

                {/* STATS */}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                    {/* TOTAL QUESTIONS */}

                    <div className="bg-white rounded-xl shadow-md p-6">

                        <h3 className="text-sm text-gray-500 uppercase">
                            Total Questions
                        </h3>

                        <h2 className=" text-4xl font-bold mt-3 text-indigo-600">

                            {summary?.totalQuestions || 0}
                        </h2>

                    </div>

                    {/* AVERAGE SCORE */}

                    <div className="bg-white rounded-xl shadow-md p-6">

                        <h3 className="text-sm text-gray-500 uppercase">
                            Average Score                        </h3>

                        <h2 className=" text-4xl font-bold mt-3 text-green-600">

                            {summary?.averageScore || 0}
                        </h2>

                    </div>

                    {/* HIGHEST SCORE */}

                    <div className="bg-white rounded-xl shadow-md p-6">

                        <h3 className="text-sm text-gray-500 uppercase">
                            Highest Score
                        </h3>

                        <h2 className=" text-4xl font-bold mt-3 text-blue-600">

                            {summary?.highestScore || 0}
                        </h2>

                    </div>

                    {/* LATEST SCORE */}

                    <div className="bg-white rounded-xl shadow-md p-6">

                        <h3 className="text-sm text-gray-500 uppercase">
                            Latest Score
                        </h3>

                        <h2 className=" text-4xl font-bold mt-3 text-orange-600">

                            {summary?.latestScore || 0}
                        </h2>

                    </div>

                </div>

                {/* HISTORY TABLE */}

                <div className="bg-white rounded-xl shadow-md mt-8 mb-8 overflow-hidden">

                    <div className="p-6 border-b">

                        <h2 className="text-2xl font-semibold">
                            Interview Attemts
                        </h2>

                    </div>

                    {history.length === 0 ? (

                        <div className="p-8 text-center text-gray-500">
                            No Interview Attemps found
                        </div>

                    ) : (
                        <div className="overflow-x-auto">

                            <table className="w-full">

                                <thead>

                                    <tr className="bg-gray-50">

                                        <th className="text-left p-4">
                                            Question
                                        </th>

                                        <th className="text-left p-4">
                                            Score
                                        </th>

                                        <th className="text-left p-4">
                                            Date
                                        </th>

                                    </tr>

                                </thead>

                                <tbody>

                                    {history.map((item, index) => (
                                        <tr
                                            key={index}
                                            className="border-t hover:bg-gray-50"
                                        >
                                            <td className="p-4 max-w-md">

                                                <p className="truncate">
                                                    {item.question}
                                                </p>
                                            </td>

                                            <td className="p-4">

                                                <span
                                                    className={`px-3 py1 rounded-full text-sm font-medium
                                                        ${item.sore > 8
                                                            ? "bg-green-100 text-green-700"
                                                            : item.score >= 5
                                                                ? "bg-yellow-100 text-yellow-700"
                                                                : "bg-red-100 text-red-700"
                                                        }`}
                                                >
                                                    {item.score}/10
                                                </span>

                                            </td>

                                            <td className="p-4 text-gray-500">

                                                {new Date(
                                                    item.createdAt
                                                ).toLocaleDateString()}

                                            </td>

                                        </tr>

                                    ))
                                    }

                                </tbody>
                            </table>
                        </div>
                    )
                    }


                </div>


                <Link
                    to={`/career-roadmap/${id}`}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-md "
                >
                    Career Roadmap
                </Link>
            </div>
        </div>
    )
}

export default InterviewHistory
