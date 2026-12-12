import express from "express";
import { Create_rating, CreateProduct, Delete_product, Fetch_Discounted_Products, Fetch_Popular_Products, Fetch_Product, Fetch_Products, Update_product } from "../controller/productController.js";
import { isAuthenticated } from "../utils/auth.js";


const ProductRouter = express.Router();

ProductRouter.route("/create").post(CreateProduct);
ProductRouter.route("/products").get(Fetch_Products);
ProductRouter.route("/popular").get(Fetch_Popular_Products);
ProductRouter.route("/discounted").get(Fetch_Discounted_Products);
ProductRouter.route("/product/:id").get(Fetch_Product);
ProductRouter.route("/update/:id").put(Update_product);
ProductRouter.route("/delete/:id").delete(Delete_product);
ProductRouter.route("/rating/:id").put(isAuthenticated, Create_rating);

export default ProductRouter;