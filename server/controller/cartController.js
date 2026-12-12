import Cart from "../model/cartModel.js";

export const Craete_Cart = async (req, res) => {
  try {
    console.log("hitt")
    const { title, category, brand, price, quantity, image, color, productid } = req.body;
    if (!title || !category || !brand || !price || !quantity || !image) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }
    if (!color) {
      return res.status(400).json({
        success: false,
        message: 'please select color'
      });
    }
    const existingCart = await Cart.findOne({ productid: productid, createdBy: req.user._id });
    if (existingCart) {
      existingCart.quantity += quantity;
      await existingCart.save();
      return res.status(200).json({
        success: true,
        message: 'Product already in cart, quantity updated',
        cart: existingCart
      });
    }
    const createdBy = req.user._id;
    const cart = await Cart.create({ title, category, brand, price, quantity, image, color, createdBy, productid });
    res.status(201).json({
      success: true,
      message: 'Add To cart Successfull',
      cart
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
}

export const Get_Carts = async (req, res) => {
  try {
    const carts = await Cart.find({ createdBy: req.user._id });
    if (!carts) return res.status(404).json({
      success: false,
      message: 'No cart found'
    });
    res.status(200).json({
      success: true,
      message: 'Get cart Successfull',
      carts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
}

export const Delete_Cart = async (req, res) => {
  try {
    const cart = await Cart.findByIdAndDelete(req.params.id);
    if (!cart) return res.status(404).json({
      success: false,
      message: 'Cart not found'
    });
    res.status(200).json({
      success: true,
      message: 'Cart deleted successfully',
      cart
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
}
export const Descrement = async (req, res) => {
  try {
    const cart = await Cart.findById(req.params.id);
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }

    // Ensure quantity doesn't drop below 1 (or 0, if that's allowed)
    if (cart.quantity > 1) {
      cart.quantity -= 1;
      await cart.save(); // Save the updated cart to the database
      res.status(200).json({
        success: true,
        message: "Quantity decremented successfully",
        cart,
      });
    } else {
      res.status(400).json({
        success: false,
        message: "Quantity cannot be less than 1",
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const Increment = async (req, res) => {
  try {
    const cart = await Cart.findById(req.params.id);
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }

    cart.quantity += 1;
    await cart.save(); // Save the updated cart to the database
    res.status(200).json({
      success: true,
      message: "Quantity incremented successfully",
      cart,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


