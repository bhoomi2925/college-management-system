import express from "express";
import {
  forgotPasswordController,
  loginController,
  registerController,
} from "../controller/authController.js";
import {
  authRequired as requireSignIn,
} from "../middleware/auth.js";

const router = express.Router();

router.post("/register", registerController);

router.post("/login", loginController);

router.post("/forgot-password", forgotPasswordController);

router.get("/user-auth", requireSignIn, (req, res) => {
  res.status(200).send({ ok: true });
});


export default router;
