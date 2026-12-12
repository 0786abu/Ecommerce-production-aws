import mongoose from "mongoose";


const {Schema} = mongoose;

const productschema = new Schema({
    title:{
        type:String,
        required:true
    },
    description:{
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
    images:[
        {
            type:String
        }
    ],
    price:{
        type:Number,
        required:true
    },
    discount:{
        type:Number,
        default:0
    },
    stock:{
        type:Number,
        required:true
    },
    colors:[
        {
            type:String
        }
    ],
    type:{
        type:String,
        required:true
    },
    featured:{
        type:Boolean,
        default:false
    },
    numofreview:{
        type:Number,
        default:0
    },
    rating:{
        type:Number,
        default:0
    },
    reviews:[
        {
            id:{
                type:String
            },
            name:{
                type:String
            },
            email:{
                type:String
            },
            profile:{
                type:String
            },
            rating:{
                type:Number
            },
            message:{
                type:String
            }
        }
    ],
    createdAt:{
        type:Date,
        default:Date.now
    }
});


const Product = mongoose.model("Product", productschema);

export default Product;