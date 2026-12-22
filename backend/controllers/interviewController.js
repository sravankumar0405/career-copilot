const Resume = require("../models/Resume");
const model = require("../services/geminiService");

const generateInterview = async (req, res) => {

    try {

        const { jobDescription } = req.body;

        const resume = await Resume.findOne({
            _id: req.params.id,
            user: req.user._id,
        });


        if (!resume) {

            return res.status(404).json({
                success: false,
                message: "Resume not found"
            });
        }

        // const prompt = `
        // You are a Senior Technical Interviewer.

        // Based on the candidate resume
        // and job description below,
        // generate interview questions.

        // Resume:

        // ${resume.extractedText}

        // Job Description:

        // ${jobDescription}

        // Return ONLY valid JSON.

        // {
        // "technicalQuestions": [],
        // "behavioralQuestions": [],
        // "hrQuestions": []
        // }

        // `;

        // Creatig a retry logic if ai itegratio fails

        const prompt = `
            You are a Senior Technical Interviewer.

            Analyze the candidate's resume and the provided job description.

            Generate interview questions relevant to the candidate's skills,
            experience, and target job role.

            Resume:
            ${resume.extractedText}

            Job Description:
            ${jobDescription}

            Generate:
            1. 5 Technical Questions
            2. 5 Behavioral Questions
            3. 5 HR Questions

            Return ONLY valid JSON.
            Do not include markdown code blocks or explanations.

            Follow this exact JSON structure:

            {
                "technicalQuestions": [
                    {
                        "question": "Question text",
                    }
                ],
                "behavioralQuestions": [
                    {
                        "question": "Question text",
                    }
                ],
                "hrQuestions": [
                    {
                        "question": "Question text",
                    }
                ]
            }

            `;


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

        const result = await generateWithRetry(
            prompt
        );

        const rawResponse = result.response.text();

        const interview =
            JSON.parse(rawResponse);

        resume.mockInterview =
            interview;

        await resume.save();

        res.status(200).json({
            success: true,
            interview
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        })
    }
};

module.exports = {
    generateInterview
};