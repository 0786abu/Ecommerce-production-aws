import mongoose from "mongoose";

const {Schema} = mongoose;

const favschema = new Schema({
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
    createdBy:{
        type: String,
        required:true
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
});


const Favourite = mongoose.model("Favourite", favschema);

export default Favourite;