const products=require("../modals/productModal")


exports.addProduct=async(req,res)=>{

    try{
           const{title,price,rating,category,image}=req.body

   
      
    
        const newProduct=new products({
            title,
            price,
            rating,
            category,
            image
        })
        await newProduct.save()
        res.status(200).json("product added successfully")
    
    
    }catch(err){
        console.log(err);
        res.status(500).json("server error")
    }

   
 
}

exports.getProduct=async(req,res)=>{
    try{
        const response=await products.find()
    res.status(200).json(response)
    }catch(err){
        console.log(err);
        res.status(500).json("server error")
    
    }
  

}
exports.delete=async(req,res)=>{
    try{
         const id=req.params.id
    const response= await products.findByIdAndDelete(id)
    res.status(200).json(response)
    }catch(err){
        console.log(err);
        res.status(500).json("server error")
    }
  

        
}