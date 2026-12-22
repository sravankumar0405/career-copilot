import { useEffect, useState } from "react";

import {
    getApplications,
    createApplication,
    updateApplication,
    deleteApplication
} from "../services/applicationService";
import { toast } from "react-toastify";


function ApplicationTracker() {

    const [applications, setApplications] = useState([]);

    const [company, setCompany] = useState("");
    const [role, setRole] = useState("");
    const [status, setStatus] = useState("Applied");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // FETCH APPLICATIONS

    const fetchApplications = async () => {

        try {

            setError("");

            const data = await getApplications();

            setApplications(data.applications || []);

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Failed to fetch applications"
            );

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        fetchApplications();

    }, []);


    // CREATE APPLICATION

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await createApplication({
                company,
                role,
                status
            });

            setCompany("");
            setRole("");
            setStatus("Applied");

            fetchApplications();

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Failed to create application"
            );

        }

    };


    // UPDATE APPLICATION STATUS

    const handleStatusChange = async (id, newStatus) => {

        try {

            await updateApplication(id, newStatus);

            fetchApplications();

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Failed to update application"
            );

        }

    };


    // DELETE APPLICATION

    const handleDelete = (id) => {

        toast.warn(
            ({ closeToast }) => (
                <div>
                    <p className="font-semibold text-slate-800">
                        Are you sure you want to delete this application ?
                    </p>

                    <div className="flex gap-3 mt-3">

                        <button
                            onClick={() => {
                                closeToast();
                                confirmDelete(id);
                            }}
                            className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm"
                        >
                            Yes, Delete
                        </button>

                        <button
                            onClick={closeToast}
                            className="bg-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm"
                        >
                            Cancel
                        </button>

                    </div>
                </div>
            ),
            {
                autoClose: false,
                closeOnClick: false,
                closeButton: false,
                draggable: false,
            }
        );

    };

     const confirmDelete = async (id) => {
    
        try {

          await deleteApplication(id);

            fetchApplications();
    
          toast.success("Application deleted successfully!");
    
        } catch (error) {
    
          console.error("Failed to delete application:", error);
    
          toast.error("Unable to delete application. Please try again.");
    
        } 
    
      };

    // const handleDelete = async (id) => {

    //     const confirmDelete = window.confirm(
    //         "Are you sure you want to delete this application?"
    //     );

    //     if (!confirmDelete) return;

    //     try {

    //         await deleteApplication(id);

    //         fetchApplications();

    //     } catch (error) {

    //         setError(
    //             error.response?.data?.message ||
    //             "Failed to delete application"
    //         );

    //     }

    // };


    // STATISTICS

    const totalApplications = applications.length;

    const appliedCount = applications.filter(
        app => app.status === "Applied"
    ).length;

    const interviewCount = applications.filter(
        app => app.status === "Interview"
    ).length;

    const offerCount = applications.filter(
        app => app.status === "Offer"
    ).length;


    // LOADING

    if (loading) {

        return (

            <div className="min-h-screen flex items-center justify-center bg-slate-100">

                <div className="w-12 h-12 border-indigo-100 border-t-indigo-600 animate-spin rounded-full"></div>
                <p className="text-lg text-slate-600">
                    Loading applications...
                </p>

            </div>

        );

    }


    return (

        <div className="min-h-screen bg-slate-100 py-10 px-4">

            <div className="max-w-6xl mx-auto">

                {/* HEADER */}

                <h1 className="text-4xl font-bold text-slate-800 mb-8">

                    Job Application Tracker

                </h1>


                {/* ERROR MESSAGE */}

                {error && (

                    <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-6">

                        {error}

                    </div>

                )}


                {/* CREATE APPLICATION FORM */}

                <div className="bg-white p-6 rounded-xl shadow mb-8">

                    <h2 className="text-xl font-semibold mb-5">

                        Add New Application

                    </h2>

                    <form
                        onSubmit={handleSubmit}
                        className="grid md:grid-cols-2 gap-4"
                    >

                        <input
                            type="text"
                            placeholder="Company Name"
                            value={company}
                            onChange={(e) =>
                                setCompany(e.target.value)
                            }
                            required
                            className="w-full border border-slate-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                        />

                        <input
                            type="text"
                            placeholder="Job Role"
                            value={role}
                            onChange={(e) =>
                                setRole(e.target.value)
                            }
                            required
                            className="w-full border border-slate-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                        />

                        <select
                            value={status}
                            onChange={(e) =>
                                setStatus(e.target.value)
                            }
                            className="w-full border border-slate-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                        >

                            <option value="Applied">
                                Applied
                            </option>

                            <option value="Interview">
                                Interview
                            </option>

                            <option value="Rejected">
                                Rejected
                            </option>

                            <option value="Offer">
                                Offer
                            </option>

                        </select>

                        <button
                            type="submit"
                            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-medium transition"
                        >

                            Add Application

                        </button>

                    </form>

                </div>


                {/* DASHBOARD STATISTICS */}

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">

                    <div className="bg-white p-6 rounded-xl shadow">

                        <h3 className="text-slate-500">
                            Total
                        </h3>

                        <p className="text-3xl font-bold text-slate-800">
                            {totalApplications}
                        </p>

                    </div>

                    <div className="bg-white p-6 rounded-xl shadow">

                        <h3 className="text-slate-500">
                            Applied
                        </h3>

                        <p className="text-3xl font-bold text-blue-500">
                            {appliedCount}
                        </p>

                    </div>

                    <div className="bg-white p-6 rounded-xl shadow">

                        <h3 className="text-slate-500">
                            Interviews
                        </h3>

                        <p className="text-3xl font-bold text-yellow-500">
                            {interviewCount}
                        </p>

                    </div>

                    <div className="bg-white p-6 rounded-xl shadow">

                        <h3 className="text-slate-500">
                            Offers
                        </h3>

                        <p className="text-3xl font-bold text-green-500">
                            {offerCount}
                        </p>

                    </div>

                </div>


                {/* APPLICATION TABLE */}

                <div className="bg-white rounded-xl shadow overflow-x-auto">

                    <div className="p-6 border-b">

                        <h2 className="text-xl font-semibold text-slate-800">

                            My Applications

                        </h2>

                    </div>

                    {applications.length === 0 ? (

                        <div className="text-center py-12">

                            <h3 className="text-xl font-semibold text-slate-700">

                                No Applications Found

                            </h3>

                            <p className="text-slate-500 mt-2">

                                Start tracking your job applications by adding one above.

                            </p>

                        </div>

                    ) : (

                        <table className="w-full text-left">

                            <thead>

                                <tr className="bg-slate-50 text-slate-600">

                                    <th className="p-4">
                                        Company
                                    </th>

                                    <th className="p-4">
                                        Role
                                    </th>

                                    <th className="p-4">
                                        Status
                                    </th>

                                    <th className="p-4">
                                        Actions
                                    </th>

                                </tr>

                            </thead>

                            <tbody>

                                {applications.map((app) => (

                                    <tr
                                        key={app._id}
                                        className="border-t hover:bg-slate-50"
                                    >

                                        <td className="p-4 font-medium text-slate-800">
                                            {app.company}
                                        </td>

                                        <td className="p-4 text-slate-600">
                                            {app.role}
                                        </td>

                                        <td className="p-4">

                                            <select
                                                value={app.status}
                                                onChange={(e) =>
                                                    handleStatusChange(
                                                        app._id,
                                                        e.target.value
                                                    )
                                                }
                                                className="border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                                            >

                                                <option value="Applied">
                                                    Applied
                                                </option>

                                                <option value="Interview">
                                                    Interview
                                                </option>

                                                <option value="Rejected">
                                                    Rejected
                                                </option>

                                                <option value="Offer">
                                                    Offer
                                                </option>

                                            </select>

                                        </td>

                                        <td className="p-4">

                                            <button
                                                onClick={() =>
                                                    handleDelete(app._id)
                                                }
                                                className="bg-red-100 hover:bg-red-200 text-red-600 px-4 py-2 rounded-lg text-sm font-medium transition cursor-pointer"
                                            >

                                                Delete

                                            </button>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    )}

                </div>

            </div>

        </div>

    );

}

export default ApplicationTracker;
