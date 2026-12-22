const Resume = require("../models/Resume");
const model = require("../services/geminiService");

const generateCareerRoadmap = async (req, res) => {

    try {

        const { targetRole } = req.body;

        // Fetch latest uploaded resume
        const resume = await Resume.findOne({
            user: req.user.id
        }).sort({
            createdAt: -1
        });

        if (!resume) {
            return res.status(404).json({
                success: false,
                message: "Resume not found"
            });
        }

        const prompt =
            `You are a senior career mentor.

            Analyze this resume:

            ${resume.extractedText}

            Target Role:

            ${targetRole}

            Return ONLY valid JSON.

            {
            "targetRole": "",
            "missingSkills": [],
            "roadmap": [
                {
                "week": 1,
                "focus": ""
                }
            ]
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

        const rawResponse = result.response.text();

        const roadmap =
            JSON.parse(rawResponse);

        resume.careerRoadmap = roadmap;

        await resume.save();

        res.status(200).json({
            success: true,
            roadmap
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        })
    }
};

module.exports = {
    generateCareerRoadmap
};