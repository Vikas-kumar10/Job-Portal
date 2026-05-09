import express from "express";
import {applyJob , getAppliedJob , getApplicant, updateStatus} from "../controllers/application.controller.js"
import isAuthenticate from "../middleware/isAuthenticated.js"

const router = express.Router();

router.get("/apply/:id",isAuthenticate, applyJob)
router.get("/get",isAuthenticate, getAppliedJob)
router.get("/:id/applicants",isAuthenticate, getApplicant)
router.post("/status/:id/update",isAuthenticate, updateStatus)

export default router