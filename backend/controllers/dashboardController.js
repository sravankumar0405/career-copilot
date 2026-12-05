const Resume = require("../models/Resume");
const Application = require("../models/Application");

const getDashboard = async (req, res) => {

    try {

        const resumes = await Resume.findById({
            user: req.user.id
        });

        const applications = await Application.find({
            user: req.user.id
        });

        let atsScore = 0;
        let matchScore = 0;
        let averageInterviewScore = 0;

        if (resumes.length > 0) {

            const latestResume = 
                resumes[
                    resumes.length - 1
                ];
            
            atsScore = 
                latestResume
                ?.aiAnalysis
                ?.atsScore || 0;
            
            matchScore = 
                latestResume
                    ?.jobMatchAnalysis
                    ?.matchScore || 0;
                
            const results = 
                latestResume
                    ?.interviewResults || []
                    
            if (
                results.length > 0
            ) {

                averageInterviewScore = 
                    (
                        results.reduce(
                            (sum, item) => sum + item.score,
                            0
                        ) /
                        results.length
                    ).toFixed(1)
            }
        }

        res.json({
            success: true,
            stats: {

                atsScore,

                matchScore,

                averageInterviewScore,

                applications: 
                    applications.length
            },

            resumes,

            applications
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        })
    }
};

module.exports = {
    getDashboard
}