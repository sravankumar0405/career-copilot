import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import {
    getResumeById,
} from "../services/resumeService";

import {
    evaluateAnswer,
} from "../services/interviewSessionService";
import { toast } from "react-toastify";

function InterviewSession() {
    const { id } = useParams();

    const [questions, setQuestions] =
        useState([]);

    const [currentIndex, setCurrentIndex] =
        useState(0);

    const [answer, setAnswer] =
        useState("");

    const [evaluation, setEvaluation] =
        useState(null);

    const [loading, setLoading] =
        useState(false);

    const [pageLoading, setPageLoading] =
        useState(true);

    useEffect(() => {
        fetchQuestions();
    }, []);

    const fetchQuestions = async () => {
        try {
            const data =
                await getResumeById(id);

            const resume =
                data.resume;
            console.log(resume);


            const allQuestions = [

                ...(resume.mockInterview
                    ?.technicalQuestions || []),

                // ...(resume.mockInterview
                //     ?.behavioralQuestions || []),

                // ...(resume.mockInterview
                //     ?.hrQuestions || [])

            ];

            setQuestions(
                allQuestions
            );

        } catch (error) {

            console.log(error);

        } finally {

            setPageLoading(false);

        }
    };

    const currentQuestion =
        questions[currentIndex];

    const handleSubmit = async () => {
        if (!answer.trim()) {
            toast.success(
                "Please Enter Your Answer"
            );
            return;
        }

        try {

            setLoading(true);

            const data =
                await evaluateAnswer(
                    id,
                    currentQuestion.question,
                    answer
                );

            setEvaluation(
                data.evaluation
            );

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);

        }
    };

    const handleNext = () => {

        setAnswer("");

        setEvaluation(null);

        setCurrentIndex(
            (prev) => prev + 1
        );

    };

    const isLastQuestion =
        currentIndex ===
        questions.length - 1;

    if (pageLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <h2 className="text-xl font-semibold">
                    Loading Interview...
                </h2>
            </div>
        );
    }

    if (questions.length === 0) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <h2 className="text-xl font-semibold text-red-500">
                    No Interview Questions Found
                </h2>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-100 py-10 px-4">

            <div className="max-w-5xl mx-auto">

                {/* HEADER */}

                <div className="mb-8">

                    <h1 className="text-4xl font-bold text-slate-800">
                        AI Interview Session
                    </h1>

                    <p className="text-slate-500 mt-2">
                        Practice questions generated
                        specifically for your resume.
                    </p>

                </div>

                {/* PROGRESS */}

                <div className="bg-white rounded-xl shadow p-6 mb-6">

                    <div className="flex justify-between">

                        <h2 className="font-semibold text-lg">
                            Question{" "}
                            {currentIndex + 1}
                            {" "}of{" "}
                            {questions.length}
                        </h2>

                        <span className="text-sm text-slate-500">
                            Progress
                        </span>

                    </div>

                    <div className="w-full bg-slate-200 rounded-full h-3 mt-4">

                        <div
                            className="bg-indigo-600 h-3 rounded-full"
                            style={{
                                width: `${((currentIndex + 1) /
                                    questions.length) *
                                    100
                                    }%`,
                            }}
                        />

                    </div>

                </div>

                {/* QUESTION */}

                <div className="bg-white rounded-xl shadow p-8">

                    <h2 className="text-2xl font-bold text-slate-800">
                        Interview Question
                    </h2>

                    <p className="mt-4 text-lg text-slate-700">
                        {currentQuestion.question}
                    </p>

                    <textarea
                        rows={8}
                        value={answer}
                        onChange={(e) =>
                            setAnswer(
                                e.target.value
                            )
                        }
                        placeholder="Write your answer..."
                        className="w-full mt-6 border border-slate-300 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />

                    {!evaluation && (

                        <button
                            onClick={handleSubmit}
                            disabled={loading}
                            className="mt-6 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg"
                        >

                            {loading
                                ? "Evaluating..."
                                : "Submit Answer"}

                        </button>

                    )}

                </div>

                {/* EVALUATION */}

                {evaluation && (

                    <div className="mt-8 space-y-6">

                        {/* SCORE */}

                        <div className="bg-white rounded-xl shadow p-6">

                            <h2 className="text-xl font-bold">
                                Score
                            </h2>

                            <div className="text-6xl text-green-600 font-bold mt-4">
                                {evaluation.score}/10
                            </div>

                        </div>

                        {/* STRENGTHS */}

                        <div className="bg-white rounded-xl shadow p-6">

                            <h2 className="text-xl font-bold text-green-600 mb-4">
                                ✅ Strengths
                            </h2>

                            <ul className="space-y-2">

                                {evaluation.strengths.map(
                                    (item, index) => (

                                        <li
                                            key={index}
                                            className="bg-green-50 p-3 rounded-lg"
                                        >
                                            {item}
                                        </li>

                                    )
                                )}

                            </ul>

                        </div>

                        {/* WEAKNESSES */}

                        <div className="bg-white rounded-xl shadow p-6">

                            <h2 className="text-xl font-bold text-red-600 mb-4">
                                ❌ Areas To Improve
                            </h2>

                            <ul className="space-y-2">

                                {evaluation.weaknesses.map(
                                    (item, index) => (

                                        <li
                                            key={index}
                                            className="bg-red-50 p-3 rounded-lg"
                                        >
                                            {item}
                                        </li>

                                    )
                                )}

                            </ul>

                        </div>

                        {/* IMPROVED ANSWER */}

                        <div className="bg-white rounded-xl shadow p-6">

                            <h2 className="text-xl font-bold text-blue-600 mb-4">
                                💡 Ideal Answer
                            </h2>

                            <div className="bg-blue-50 p-4 rounded-lg whitespace-pre-wrap">
                                {evaluation.improvedAnswer}
                            </div>

                        </div>

                        {/* NEXT QUESTION */}

                        {!isLastQuestion ? (

                            <button
                                onClick={handleNext}
                                className="bg-slate-800 hover:bg-black text-white px-6 py-3 rounded-lg"
                            >
                                Next Question →
                            </button>

                        ) : (

                            <>
                                <div className="bg-green-100 text-green-700 p-6 rounded-xl font-semibold">
                                    🎉 Interview Session Completed
                                </div>

                                <Link
                                    to={`/interview-history/${resume._id}`}
                                    className="bg-slate-700 hover:bg-slate-800 text-white px-4 py-2 rounded-lg"
                                >
                                    View History
                                </Link>

                            </>



                        )}

                    </div>

                )}

            </div>

        </div>
    );
}

export default InterviewSession;