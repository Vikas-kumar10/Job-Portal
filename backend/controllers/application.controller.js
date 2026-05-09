import { application } from "express";
import { Application } from "../models/application.model.js";
import { Job } from "../models/job.model.js"; // fixed import name
import { populate } from "dotenv";

export const applyJob = async (req, res) => {
    try {
        const userId = req.id;
        const jobId = req.params.id; // removed space

        // check userId
        if (!userId) {
            return res.status(400).json({
                message: "User not authenticated",
                success: false
            });
        }

        // check if already applied
        const existingApplication = await Application.findOne({ // findOne fixed
            job: jobId,
            applicant: userId
        });

        if (existingApplication) {
            return res.status(400).json({
                message: "You already applied for this job",
                success: false
            });
        }

        // check if job exists
        const job = await Job.findById(jobId); // correct model

        if (!job) {
            return res.status(404).json({
                message: "Job not found",
                success: false
            });
        }

        // create new application
        const newApplication = await Application.create({
            job: jobId,
            applicant: userId
        });

        // push application id to job
        job.applications.push(newApplication._id);

        await job.save();

        return res.status(201).json({
            message: "Job applied successfully",
            success: true
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
};

/* GET Applied Job */
export const getAppliedJob = async (req, res) => {
    try {
        const userId = req.id;

        // find applications of user and sort
        const application = await Application.find({ applicant: userId })
            .sort({ createdAt: -1 }) // fixed sort
            .populate({
                path: "job",
                options: { sort: { createdAt: -1 } }, // fixed key
                populate: {
                    path: "company",
                    options: { sort: { createdAt: -1 } } // fixed key
                }
            });

        // check empty array
        if (!application || application.length === 0) {
            return res.status(404).json({
                message: "No applied jobs found",
                success: false
            });
        }

        return res.status(200).json({
            application,
            success: true
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
};


/*  Admin will check , how many person apply  */
export const getApplicant = async (req, res) => {
    try {
        const jobId = req.params.id;

        // find job and populate applications
        const job = await Job.findById(jobId)
            .populate({
                path: "applications",
                options: { sort: { createdAt: -1 } }, // fixed sort syntax
                populate: {
                    path: "applicant" // populate applicant inside application
                }
            });

        // check job exist
        if (!job) {
            return res.status(404).json({
                message: "Job not found",
                success: false
            });
        }

        return res.status(200).json({
            job,
            success: true
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
};

/*Upadate Status */
export const updateStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const applicationId = req.params.id;

        // check status
        if (!status) {
            return res.status(400).json({
                message: "Status is required",
                success: false
            });
        }

        // find application by id
        const application = await Application.findOne({ _id: applicationId });

        if (!application) {
            return res.status(404).json({
                message: "Application not found",
                success: false
            });
        }

        // update status
        application.status = status.toLowerCase(); // fixed typo
        await application.save();

        return res.status(200).json({
            message: "Status updated successfully",
            success: true
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
};