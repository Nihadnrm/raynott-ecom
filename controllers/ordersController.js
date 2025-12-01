const orders = require("../modals/OrderModal");
const products = require("../modals/productModal");

// PLACE ORDER
exports.placeOrder = async (req, res) => {
  try {
    const userId = req.payload; // from JWT
    const { productId, qty, customerName, phone, address } = req.body;

    if (!userId || !productId || !qty || !customerName || !phone || !address) {
      return res.status(400).json("All fields are required");
    }

    // Get product to fetch price
    const product = await products.findById(productId);
    if (!product) return res.status(404).json("Product not found");

    const totalPrice = product.price * qty;

    const newOrder = new orders({
      userId,
      productId,
      qty,
      totalPrice,
      customerName,
      phone,
      address,
    });

    await newOrder.save();

    res.status(200).json({
      message: "Order placed successfully",
      order: newOrder,
    });

  } catch (err) {
    console.log(err);
    res.status(500).json("Server error");
  }
};


// GET ALL ORDERS (Admin)
exports.getAllOrders = async (req, res) => {
  try {
    const orderList = await orders.find().populate("productId");
    res.status(200).json(orderList);
  } catch (err) {
    console.log(err);
    res.status(500).json("Server error");
  }
};


// GET USER ORDERS
exports.getUserOrders = async (req, res) => {
  try {
    const userId = req.payload;

    const userOrders = await orders
      .find({ userId })
      .populate("productId");

    res.status(200).json(userOrders);
  } catch (err) {
    console.log(err);
    res.status(500).json("Server error");
  }
};

exports.deleteOrder = async (req, res) => {
    try{
        const userId = req.payload;
    const id = req.params.id;
    const response=await orders.findByIdAndDelete(id,{userId})
    res.status(200).json(response)
    }catch(err){
        console.log(err);
        res.status(500).json("server error")
    }
    
}
