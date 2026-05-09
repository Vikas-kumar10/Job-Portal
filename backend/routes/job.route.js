import express from "express"
import { postJob, getAllJob,getJobById, getAdminJobs} from "../controllers/job.controller.js"
import isAuthenticate from "../middleware/isAuthenticated.js"

const router = express.Router();

router.post("/post",isAuthenticate, postJob)
router.get("/get", getAllJob)
router.get("/getjob/:id",isAuthenticate, getJobById)
router.get("/getadmin",isAuthenticate ,getAdminJobs)

export default router