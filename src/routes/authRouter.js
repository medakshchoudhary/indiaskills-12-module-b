import express, { Router } from "express";

import registerUser from "../controllers/registerUser.js";
import loginUser from "../controllers/loginUser.js";
import logoutUser from "../controllers/logoutUser.js";
import viewProfile from "../controllers/viewProfile.js";

const router = express.Router();

router.post("/auth/register", registerUser);
router.post("/auth/login", loginUser);
router.get("/auth/profile", viewProfile);
router.post("/auth/logout", logoutUser);

export default router;