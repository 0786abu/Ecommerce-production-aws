import express from "express";
import { isAuthenticated } from "../utils/auth.js";
import { apikey, Payemnt_Create } from "../controller/paymentController.js";


const PaymentRouter = express.Router();

PaymentRouter.route("/payment").post(isAuthenticated,Payemnt_Create);
PaymentRouter.route("http://localhost:4800key").get(isAuthenticated,apikey);

export default PaymentRouter;