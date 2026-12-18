import { Router } from "express";

import {
    validateRegister
} from "../middleware/auth.middleware.js";

import {
    registerController
} from "../controller/auth.controller.js";

const router = Router();

router.post(
    "/register",
    validateRegister,
    registerController
);

export default router;