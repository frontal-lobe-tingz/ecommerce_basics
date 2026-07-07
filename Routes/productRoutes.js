const productController = require("../controllers/productController");
const express = require("express");
const router = express.Router();


router.post("/addProduct",productController.createProduct);

router.get("/getProduct/:id",productController.getProductByID);

router.get("/getallProducts",productController.getAllProducts);

router.put("/updateProduct/:id",productController.updateProduct);

router.delete("/deleteProduct/:id",productController.deleteProduct);

module.exports = router;