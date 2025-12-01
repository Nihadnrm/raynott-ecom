const express=require("express")
const userController=require("../controllers/userController")
const jwt=require("../middlewares/JWTmiddleware")
const productController=require("../controllers/productController")
const ordersController=require("../controllers/ordersController")
const CartController=require("../controllers/CartController")



const route=express.Router()


route.post("/register",userController.register)
route.post("/login",userController.login)
route.get("/users",userController.getUser)


route.post("/addproduct",productController.addProduct)
route.get("/getproduct",productController.getProduct)
route.delete("/deleteproduct/:id",productController.delete)




route.post("/placeorder",jwt,ordersController.placeOrder)
route.get("/getallorders",ordersController.getAllOrders)
route.get("/getuserorders",jwt,ordersController.getUserOrders)
route.delete("/deleteorder/:id",jwt,ordersController.deleteOrder)


route.post("/addtocart", jwt, CartController.addToCart);
route.get("/getcart", jwt, CartController.getCartByUser);
route.post("/reducecart", jwt, CartController.reduceCartItem);
route.delete("/removeitem/:id", jwt, CartController.removeCartItem);


















module.exports=route