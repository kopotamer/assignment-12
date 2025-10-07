import { Router } from "express";
import  authService from "./auth.service";
import { validation } from "../../middlewares/validation.middleware";
import { signupschema } from "./auth.validation";
const router: Router = Router();

router.get("/signup",validation(signupschema), authService.signup); 
router.get("/login", authService.login);

export default router;