import express from "express";
import { isAuthenticated, isAuthorized } from "../utils/auth.js";
import { Fetch_Finance } from "../controller/financeController.js";


const FinanceRouter = express.Router();

FinanceRouter.route("/get").get(isAuthenticated,isAuthorized("admin"), Fetch_Finance);

export default FinanceRouter;  