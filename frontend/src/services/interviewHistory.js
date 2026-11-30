import axios from "axios";

const API_URL = 
    "http://localhost:5000/api/interview";

export const getInterviewHistory = 
    async (id) => {

        const token = localStorage.getItem("token");

        const response = await axios.get(

            `${API_URL}/history/${id}`,

            {
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        );

        return response.data
    };