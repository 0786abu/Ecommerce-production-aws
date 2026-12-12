import express from "express";
import { Admin_Update_User, All_Users, Delete_User, Login, Logout, Register, Resend_Email, Single_User, Update_User, VerifyOTP } from "../controller/userController.js";
import { isAuthenticated, isAuthorized } from "../utils/auth.js";


const UserRouter = express.Router();

UserRouter.route("/register").post(Register);
UserRouter.route("/login").post(Login);
UserRouter.route("/logout").get(Logout);
UserRouter.route("/verify").post(VerifyOTP);
UserRouter.route("/resend").post(Resend_Email);
UserRouter.route("/update").put(isAuthenticated, Update_User);
UserRouter.route("/single").get(isAuthenticated, Single_User);
UserRouter.route("/admin/update/:id").put(isAuthenticated,isAuthorized("admin"), Admin_Update_User);
UserRouter.route("/delete/:id").delete(isAuthenticated,isAuthorized("admin"), Delete_User);
UserRouter.route("/allusers").get(isAuthenticated,isAuthorized("admin"), All_Users);

export default UserRouter;  