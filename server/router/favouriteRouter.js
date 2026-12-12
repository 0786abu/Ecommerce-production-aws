import express from "express";
import { isAuthenticated } from "../utils/auth.js";
import { Craete_Favourite, Delete_Favourite, Get_Favourite_List } from "../controller/favouriteController.js";


const FavouriteRouter = express.Router();

FavouriteRouter.route("/create").post(isAuthenticated,Craete_Favourite);
FavouriteRouter.route("/favourites").get(isAuthenticated,Get_Favourite_List);
FavouriteRouter.route("/delete/:id").delete(isAuthenticated,Delete_Favourite);

export default FavouriteRouter;  