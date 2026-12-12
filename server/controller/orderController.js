import Cart from "../model/cartModel.js";
import Finance from "../model/financeModel.js";
import Order from "../model/orderModel.js";
import Product from "../model/ProductModel.js";
import User from "../model/userModel.js";

export const Craete_Order = async (req, res) => {
    try {
        const { orderItems, from, shippingInfo, itemsPrice, taxPrice, shippingPrice, totalPrice, paymentInfo, } = req.body;
        if (!orderItems || !shippingInfo || !itemsPrice || !taxPrice || !totalPrice || !paymentInfo) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        }
        if(itemsPrice < 1000 && !shippingPrice){
            return res.status(400).json({
                success: false,
                message: 'Shipping price is required for orders below 1000'
            });
        }
        const order = await Order.create({ orderItems, shippingInfo, itemsPrice, taxPrice, shippingPrice, totalPrice, paymentInfo, createdBy: req.user._id });
        if(from==="mobile_app"){
            await Cart.deleteMany({ createdBy: req.user._id });
        }
        res.status(201).json({
            success: true,
            message: 'Order created successfully',
            order
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
}

export const Single_Order = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (!order) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            });
        }
        res.status(200).json({
            success: true,
            message: 'Order fetched successfully',
            order
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export const My_Orders = async (req, res) => {
    try {
        const orders = await Order.find({ createdBy: req.user._id, "deletedby.user": false });
        res.status(200).json({
            success: true,
            message: 'Orders fetched successfully',
            orders
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export const all_orders = async (req, res) => {
    try {
        const orders = await Order.find({ "deletedby.admin": false });
        res.status(200).json({
            success: true,
            message: 'All orders fetched successfully',
            orders
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export const Delete_Order = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (!order) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            });
        }
        const { role } = req.user;
        switch (role) {
            case "user":
                order.deletedby.user = true;
                await order.save();
                break;
            case "admin":
                order.deletedby.admin = true;
                await order.save();
                break;
        }
        if (order.deletedby.user === true && order.deletedby.admin === true) {
            await order.deleteOne();
        }
        res.status(200).json({
            success: true,
            message: 'Order deleted successfully',
            order
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export const updateorder = async (req, res) => {
    try {
        const { orderStatus } = req.body;
        if (!orderStatus) {
            return res.status(400).json({
                success: false,
                message: 'Order status is required'
            });
        }
        const orders = await Order.findByIdAndUpdate(req.params.id, { orderStatus })

        if (orders.orderStatus === "Delivered") {
            res.status(400).json({
                success: false,
                message: "order already delivered"
            });
        }


        if (orderStatus === "Delivered") {
            orders.orderItems.forEach(async (ord) => {
                await updatestock(ord.productid, ord.quantity)
            })
        }
        const user = await User.findById(orders.createdBy);
        if (user) {
            user.completed_orders += 1;
            user.total_amount += orders.totalPrice;
            await user.save();

        }
        const finance = await Finance.findById("679656f1810647fe7f57b1c1");
        if (finance) {
            finance.total_sales += orders.totalPrice;
            finance.completed_orders += 1;
            await finance.save();
        }

        orders.orderStatus = orderStatus

        if (req.body.orderStatus === "Delivered") {
            orders.DeliveredAt = Date.now()
        }

        await orders.save({ validateBeforeSave: false })

        res.status(200).json({
            success: true,
            message: " Order update successfully",
            orders,
            user
        });
    } catch (error) {
        res.status(400).json({
            success: false, // Changed to false
            error: error.message
        });
    }
};

async function updatestock(id, quantity) {
    const product = await Product.findById(id)

    product.stock -= quantity
    await product.save({ validateBeforeSave: false })
}