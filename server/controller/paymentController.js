import Stripe from "stripe";

export const Payemnt_Create = async (req,res)=>{
    try {
        const stripe = new Stripe(process.env.stripe_secret_key)
        const mypayment = await stripe.paymentIntents.create({
            amount:req.body.amount,
            currency:"usd",
            metadata:{
                company:"Electronic Shop",
            }
        });
        res.status(200).json({
            success: true,
            message: 'Payment intent created successfully',
            client_secret:mypayment.client_secret,
            payment_intent_id: mypayment.id
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
}

export const apikey = async(req,res)=>{
    try {
        res.status(200).json({
            success: true,
            message: 'API Key',
            api_key: process.env.stripe_api_key
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}