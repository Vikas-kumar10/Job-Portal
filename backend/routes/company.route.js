import express from "express";
import {registerCompany , getCompany , getCompanyById, updateCompany} from "../controllers/company.controller.js"
import isAuthenticate from "../middleware/isAuthenticated.js"
import { upload } from "../middleware/multer.js";

const router = express.Router();

router.post("/registration",isAuthenticate, registerCompany)
router.get("/get",isAuthenticate, getCompany)
router.get("/get/:id",isAuthenticate,getCompanyById)
router.put("/update/:id",isAuthenticate,upload.single("file"),updateCompany)

export default router