import express from "express"
import { register,login,logout,updateProfile } from "../controllers/user.controller.js";
import isAuthenticate from "../middleware/isAuthenticated.js"
import { upload } from "../middleware/multer.js";

const router = express.Router();

router.post("/registration", upload.single("file"), register)
router.post("/login", login)
router.get("/logout", logout)
router.post("/profile/update",isAuthenticate,upload.single("file"),updateProfile)

export default router