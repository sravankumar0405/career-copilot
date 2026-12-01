import axios from "axios";

const API_URL = 
    "http://localhost:5000/api/career-roadmap";

export const generateCareerRoadmap = async ( id, targetRole) => {

    const token = localStorage.getItem("token");

    const response = await axios.post(

        `${API_URL}/${id}`,

        {
            targetRole
        },

        {
            headers: {
                Authorization:
                    `Bearer ${token}`
            },
        }
    );

    return response.data;
}