
import axios from "axios";

const API_URL =
    "http://localhost:5000/api/applications";


// GET ALL APPLICATIONS

export const getApplications = async () => {

    const token = localStorage.getItem("token");

    const response = await axios.get(
        API_URL,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};


// CREATE APPLICATION

export const createApplication = async (applicationData) => {

    const token = localStorage.getItem("token");

    const response = await axios.post(
        API_URL,
        applicationData,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};


// UPDATE APPLICATION STATUS

export const updateApplication = async (id, status) => {

    const token = localStorage.getItem("token");

    const response = await axios.put(
        `${API_URL}/${id}`,
        {
            status
        },
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};


// DELETE APPLICATION

export const deleteApplication = async (id) => {

    const token = localStorage.getItem("token");

    const response = await axios.delete(
        `${API_URL}/${id}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};
