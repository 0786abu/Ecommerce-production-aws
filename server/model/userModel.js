import mongoose from "mongoose";
import validator from "validator";

const {Schema} = mongoose;

const userschema = new Schema({
    name:{
        type:String,
        minength:[6,"Name should be at least 6 characters long"],
        required:true
    },
    email:{
        type:String,
        validate:[validator.isEmail,"Please enter a valid email address"],
        required:true,
        unique:true,

    },
    password:{
        type:String,
        required:true,
        minlength:[8,"Password should be at least 8 characters long"],
        select:false
    },
    role:{
        type:String,
        enum:["user","admin"],
        default:"user"
    },
    profile:{
        type:String,
        required:true
    },
    otp_code:{
        type:Number,
        default:null
    },
    isVerified:{
        type:Boolean,
        default:false
    },
    completed_orders:{
        type:Number,
        default:0
    },
    otpExpiresAt: {
        type: Date,
        default:Date.now
    },
    total_amount:{
        type:Number,
        default:0
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
});


const User = mongoose.model("User", userschema);

export default User;