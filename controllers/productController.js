const { json, where } = require("sequelize");
const Product= require("../Models/Product");


exports.createProduct =async(req,res) =>{
    //await

    try {
        const {name,description,price,quantity} = req.body;

        const product = await Product.create({
name,description,price,quantity
        })

        res.status(201).json({message:"product created",product:product})
    } catch (error) {
        res.status(500).json({error:error.message});
        
    }
}

exports.getAllProducts = async(req,res) =>{
    //await
try {
    
    const allProducts = await Product.findAll()

    res.status(200).json(allProducts)

} catch (error) {
    res.status(500).json({message:error.message})
}
    

}

exports.getProductByID = async(req,res)=>{
    try {
        const {id} = req.params;
      const product = await Product.findByPk(id);

      res.status(201).json(product);
    } catch (error) {
        res.status(500).json({error:error.message})
    }

}

exports.updateProduct = async(req,res)=>{
    try {
        
        const {id} = req.params;

        const {name,description,price,quantity}= req.body;

        const updatedProduct = await Product.update({
            name,description,price,quantity
        },{where:{id:id}})

        res.status(200).json({message:"product updated"},updatedProduct)
    } catch (error) {
        res.status(500).json({error:error.message})
    }
}

exports.deleteProduct = async (req,res) =>{
    try {
        const {id} = req.params;
        
        await Product.destroy({
            where:{id}
    });

        res.status(201).json({message:"product deleted"})
    } catch (error) {
        res.status(500).json({error:error.message})
    }
}