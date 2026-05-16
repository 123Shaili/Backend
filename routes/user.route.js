import express from "express"
import { login, signup, allUser, sendotp, getuserdetails } from "../controllers/user.controller.js";
import authMiddleware from "../middleware/authmiddleware.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/getalluser",authMiddleware, allUser);
router.get("/mydetail",authMiddleware, getuserdetails);
router.get("/sendotp",sendotp);

export default router;