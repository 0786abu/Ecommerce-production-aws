import mongoose from "mongoose";

const {Schema} = mongoose;

const Cartchema = new Schema({
    productid:{
        type:String,
        required:true
    },
    title:{
        type:String,
        required:true
    },
    category:{
        type:String,
        required:true
    },
    brand:{
        type:String,
        required:true
    },
    image:{
        type:String,
        required:true
    },
    price:{
        type:String,
        required:true
    },
    color:{
        type:String,
        required:true
    },
    quantity:{
        type:Number,
        required:true
    },
    createdBy:{
        type: String,
        required:true
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
});


const Cart = mongoose.model("Cart", Cartchema);

export default Cart;