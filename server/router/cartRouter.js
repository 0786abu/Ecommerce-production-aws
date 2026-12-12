import express from "express";
import { isAuthenticated } from "../utils/auth.js";
import { Craete_Cart, Delete_Cart, Descrement, Get_Carts, Increment } from "../controller/cartController.js";


const CartRouter = express.Router();

CartRouter.route("/create").post(isAuthenticated,Craete_Cart);
CartRouter.route("/carts").get(isAuthenticated,Get_Carts);
CartRouter.route("/delete/:id").delete(isAuthenticated,Delete_Cart);
CartRouter.route("/increment/:id").put(isAuthenticated ,Increment);
CartRouter.route("/decrement/:id").put(isAuthenticated ,Descrement);

export default CartRouter;  