import mongoose from "mongoose";
import validator from "validator";


const {Schema} = mongoose;

const contactschema = new Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        validate:[validator.isEmail,"Please enter a valid email address"],
        required:true
    },
    address:{
        type:String,
        required:true
    },
    phone:{
        type:String,
        required:true
    },
    message:{
        type:String,
        required:true
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
})

const Contact = mongoose.model("Contact", contactschema);

export default Contact;