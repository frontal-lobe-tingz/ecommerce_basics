const sequelize = require("../config/database");
const {DataTypes} = require("sequelize");

const user = sequelize.define("User",{
    name:{
        type:DataTypes.STRING,
        allowNull:false
    },
    email:{
     type:DataTypes.STRING,
     unique:true,
     allowNull:false
     },
    password:{
type:DataTypes.STRING,
allowNull:false
    }

})

module.exports = user;