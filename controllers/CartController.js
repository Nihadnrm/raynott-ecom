const carts = require("../modals/CartModal");

exports.addToCart = async (req, res) => {
  try {
    const userId = req.payload;   // ✔ Comes from JWT
    const { productId } = req.body;

    if (!productId) {
      return res.status(400).json({ message: "Product ID missing" });
    }

    let item = await carts.findOne({ userId, productId });

    if (item) {
      item.quantity += 1;
      await item.save();
      return res.status(200).json({ message: "Quantity increased", item });
    }

    const newItem = new carts({ userId, productId, quantity: 1 });
    const saved = await newItem.save();

    res.status(201).json({ message: "Added to cart", item: saved });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// GET CART ITEMS BY LOGGED USER
exports.getCartByUser = async (req, res) => {
  try {
    const userId = req.payload;
    const items = await carts.find({ userId }).populate("productId");

    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// REDUCE QUANTITY
exports.reduceCartItem = async (req, res) => {
  try {
    const userId = req.payload;
    const { productId } = req.body;

    let item = await carts.findOne({ userId, productId });
    if (!item) return res.status(404).json({ message: "Item not found" });

    if (item.quantity > 1) {
      item.quantity -= 1;
      await item.save();
      return res.status(200).json({ message: "Quantity reduced", item });
    }

    await carts.findByIdAndDelete(item._id);
    return res.status(200).json({ message: "Item removed" });

  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// DELETE SINGLE CART ITEM
exports.removeCartItem = async (req, res) => {
  try {
    const deleted = await carts.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.status(200).json({ message: "Item removed" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
