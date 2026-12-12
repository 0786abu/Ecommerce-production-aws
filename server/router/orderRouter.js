import express from "express";
import { isAuthenticated, isAuthorized } from "../utils/auth.js";
import { all_orders, Craete_Order, Delete_Order, My_Orders, Single_Order, updateorder } from "../controller/orderController.js";


const OrdreRouter = express.Router();

OrdreRouter.route("/create").post(isAuthenticated,Craete_Order);
OrdreRouter.route("/myorders").get(isAuthenticated,My_Orders);
OrdreRouter.route("/single/:id").get(isAuthenticated,Single_Order);
OrdreRouter.route("/update/:id").put(isAuthenticated,isAuthorized("admin"),updateorder);
OrdreRouter.route("/delete/:id").delete(isAuthenticated,Delete_Order);
OrdreRouter.route("/allorders").get(isAuthenticated,isAuthorized("admin"),all_orders);


export default OrdreRouter;  