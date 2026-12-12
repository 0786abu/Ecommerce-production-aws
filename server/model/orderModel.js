import mongoose from "mongoose";


const {Schema} = mongoose;

const orderschema = new Schema({
    orderItems:[
        {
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
                type:Number,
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
        }
    ],
    shippingInfo:{
        name:{
            type:String,
            required:true
        },
        address:{
            type:String,
            required:true
        },
        city:{
            type:String,
            required:true
        },
        state:{
            type:String,
            required:true
        },
        postalCode:{
            type:String,
            required:true
        },
        country:{
            type:String,
            required:true
        }
    },
    paymentInfo: {
        id: {
            type: String,
            required: true
        },
        status: {
            type: String,
            required: true
        }
    },
    itemsPrice:{
        type:Number,
        required:true
    },
    shippingPrice:{
        type:Number
    },
    taxPrice:{
        type:Number,
        required:true
    },
    totalPrice:{
        type:Number,
        required:true
    },
    orderStatus:{
        type:String,
        required:true,
        enum:["Processing","Packed","OutOfDelivery","Shipped","Delivered"],
        default:"Processing"
    },
    createdBy:{
        type:String,
        required:true
    },
    deletedby:{
        user:{
            type:Boolean,
            default:false
        },
        admin:{
            type:Boolean,
            default:false
        }
    }
})
const Order = mongoose.model("Order", orderschema);

export default Order;