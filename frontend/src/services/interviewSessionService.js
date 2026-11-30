import axios from "axios";

const API_URL = 
    "http://localhost:5000/api/interview";


export const evaluateAnswer = async (
    id,
    question,
    answer
) => {

    try {

        const token = localStorage.getItem("token");

    const response = await axios.post(
        `${API_URL}/evaluate`,

        {
            id,
            question,
            answer
        },

        {
            headers: {
                Authorization:
                `Bearer ${token}`
            },
        }
    );

    return response.data;

    } catch (error) {

        console.error(
            "Evaluate Answer API error:",
            error.response?.data || error.message
        );

        throw error;
    }
};