const Resume = require("../models/Resume");

const getInterviewHistory = async (req, res) => {

    try {

        // Finding resume using by id
        const resume = await Resume.findById(
            req.params.id
        );
        
        // Validating Resume
        if (!resume) {
            return res.status(404).json({
                success: true,
                message: "Resume not found"
            });
        }

        const results = resume.interviewResults;

        const totalQuestions = results.length;

        const totalScore = results.reduce(
            (sum, item) => 
                sum + item.score,
            0
        );

        const averageScore = totalQuestions > 0 
            ? (
                totalScore /
                totalQuestions
            ).toFixed(1)
            : 0;
        
            const highestScore = totalQuestions > 0 
                ? Math.max(
                        ...results.map(
                            result => result.score
                        )
                    )
                : 0;
            

            const latestScore = results.length
                    ? results[
                        results.length - 1
                    ].score
                    : 0;
            

            res.status(200).json({
                success: true,
                summary: {

                    totalQuestions,
                    
                    averageScore,

                    highestScore,

                    latestScore
                },

                history: results
            });
                
    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getInterviewHistory
};