const userController = require("../controllers/userController");
const productController = require("../controllers/productController");
const express =require("express")
const router = express.Router();



router.post("/register",userController.register);

router.post("/login",userController.login);



module.exports =router;
