const mongoose = require("mongoose")


const CartSchema = new mongoose.Schema({


    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: true
    },
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "products",
        required: true
    },
    quantity: {
        type: Number,
        default: 1,
        min: 1
    }

})

const carts = mongoose.model("carts", CartSchema);
module.exports = carts;