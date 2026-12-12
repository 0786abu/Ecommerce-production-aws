import express from "express";
import dotenv from "dotenv";
dotenv.config();
import DataBase from "./config/database.js";
import cors from "cors"
import ProductRouter from "./router/productRouter.js";
import Product from "./model/ProductModel.js";
import UserRouter from "./router/userRouter.js";
import cookieParser from "cookie-parser";
import User from "./model/userModel.js";
import CartRouter from "./router/cartRouter.js";
import Cart from "./model/cartModel.js";
import FavouriteRouter from "./router/favouriteRouter.js";
import Favourite from "./model/favouriteModel.js";
import OrdreRouter from "./router/orderRouter.js";
import PaymentRouter from "./router/paymentRouter.js";
import ContactRouter from "./router/cotactRouter.js";
import Order from "./model/orderModel.js";
import Contact from "./model/Contact.js";
import FinanceRouter from "./router/financeRouter.js";
import Finance from "./model/financeModel.js";


const app = express();

const port = process.env.PORT || 3000;
const INSTANCE = process.env.INSTANCE_NAME || "unknown";

app.use(cors(
    {
        origin: process.env.FRONTEND_URL || "http://localhost:8080",
        methods: ["GET", "POST", "PUT", "DELETE"],
        allowedHeaders: ["Origin", "X-Requested-With", "Content-Type", "Authorization"],
        credentials: true
    }
))

app.use(express.json());
app.use(cookieParser());
app.use("/product",ProductRouter);
app.use("/user",UserRouter);
app.use("/cart",CartRouter);
app.use("/favourite",FavouriteRouter);
app.use("/order",OrdreRouter);
app.use("/payment",PaymentRouter);
app.use("/contact",ContactRouter);
app.use("/finance",FinanceRouter);

DataBase();
Product();
User();
Cart();
Favourite();
Order();
Contact();
Finance();

app.get("/",(req,res)=>{
    try {
        res.status(200).json({
            message: "Hello, World!",
            instance: INSTANCE
        })
    } catch (error) {
        console.error(error);
    }
})

app.listen(port, "0.0.0.0", () => {
    console.log(`Server is running at http://localhost:${port}`);
})