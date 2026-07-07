const sequelize = require("../config/database");
const {DataTypes} = require("sequelize");

const Product = sequelize.define("Product",{
   
    name:{
type:DataTypes.STRING,
allowNull:false
    },

    description:{
type:DataTypes.TEXT,
allowNull:false
    },

    price:{
type:DataTypes.FLOAT,
allowNull:false
    },

    quantity:{
type:DataTypes.INTEGER,


    }

})

module.exports = Product;