const model = require("../services/geminiService");
const Resume = require("../models/Resume");

const evaluateAnswer =
    async (req, res) => {

        try {
            console.log("Controller Reached");
            
            const {
                id,
                question,
                answer
            } = req.body;

            console.log("Request body:", req.body)

            // Validating request

            if (!id || !question || !answer) {
                return res.status(400).json({
                    success: false,
                    message: "Resume ID, question and answer are required"
                })
            };

            // Finding resume
            const resume = await Resume.findOne({
                _id: id,
                user: req.user.id
            });

            console.log("User", req.user);

            console.log('Resume ID', id);


            // Creating Gemini Prompt
            const prompt = `
                You are a senior interviewer.

                Evaluate the answer below.

                Question:
                ${question}

                Answer:
                ${answer}

                Return ONLY valid JSON.

                {
                "score": 0,
                "strengths": [],
                "weaknesses": [],
                "improvedAnswer": ""
                }

            `;


            // Generate AI response
            const generateWithRetry = async (
                prompt,
                retries = 3
            ) => {

                for (
                    let i = 0;
                    i < retries;
                    i++
                ) {

                    try {

                        const result =
                            await model.generateContent(
                                prompt
                            );

                        return result;

                    } catch (error) {

                        if (
                            error.message.includes(
                                "503"
                            ) &&
                            i < retries - 1
                        ) {

                            console.log(
                                `Retry ${i + 1}`
                            );

                            await new Promise(
                                resolve =>
                                    setTimeout(
                                        resolve,
                                        3000
                                    )
                            );

                        } else {

                            throw error;

                        }

                    }

                }

            };

            const result = await generateWithRetry(prompt);

            console.log("Gemini API called");
            

            const rawResponse =
                result.response.text();
            
            console.log("Gemini Response", rawResponse);
            

            const evaluation =
                JSON.parse(rawResponse);

            console.log("Evaluation parsed", evaluation);
            

            
            // Save evaluation in MongoDB
            resume.interviewResults.push({

                question,

                answer,

                score:
                    evaluation.score,

                strengths:
                    evaluation.strengths,

                weaknesses:
                    evaluation.weaknesses,

                improvedAnswer:
                    evaluation.improvedAnswer

            });

            await resume.save();

            console.log("Resume saved successfully");
            

            // Send response
            res.status(200).json({
                success: true,
                evaluation
            });

        } catch (error) {

            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    };

module.exports = {
    evaluateAnswer
};