import mongoose from "mongoose";


const {Schema} = mongoose;

const contactschema = new Schema({
    total_sales:{
        type:Number,
        default:0
    },
    completed_orders:{
        type:Number,
        default:0
    },

});

const Finance = mongoose.model("Finance", contactschema);

export default Finance;