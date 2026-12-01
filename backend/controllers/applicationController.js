const Application =
    require("../models/Application");

const createApplication =
    async (req, res) => {

        try {

            const application =
                await Application.create({

                    user: req.user.id,

                    company:
                        req.body.company,

                    role:
                        req.body.role,

                    status:
                        req.body.status

                });

            res.status(201).json({

                success: true,

                application

            });

        } catch (error) {

            res.status(500).json({

                success: false,

                message: error.message

            });

        }

    };

const getApplications =
    async (req, res) => {

        try {

            const applications =
                await Application.find({

                    user: req.user.id

                });

            res.status(200).json({

                success: true,

                applications

            });

        } catch (error) {

            res.status(500).json({

                success: false,

                message: error.message

            });

        }

    };

const updateApplication =
    async (req, res) => {

        try {

            const application =
                await Application.findByIdAndUpdate(

                    req.params.id,

                    {
                        status: req.body.status
                    },

                    { new: true }

                );

            res.status(200).json({

                success: true,

                application

            });

        } catch (error) {

            res.status(500).json({

                success: false,

                message: error.message

            });

        }

    };

const deleteApplication =
    async (req, res) => {

        try {

            await Application.findByIdAndDelete(
                req.params.id
            );

            res.status(200).json({

                success: true,

                message: "Application deleted"

            });

        } catch (error) {

            res.status(500).json({

                success: false,

                message: error.message

            });

        }

    };

module.exports = {
    createApplication,
    getApplications,
    updateApplication,
    deleteApplication
};