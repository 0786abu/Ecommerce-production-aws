import { configureStore } from "@reduxjs/toolkit";
import Product from "./slice/productSlice"
import Auth from "./slice/userSlice"
import Cart from "./slice/cartSlice"
import Favourite from "./slice/favouriteSlice"
import Order from "./slice/orderSlice"
import Contact from "./slice/contactSlice"
import Finance from "./slice/financeSlice"

const store = configureStore({
    reducer: {
        Product,
        Auth,
        Cart,
        Favourite,
        Order,
        Contact,
        Finance
    },
})

export default store;