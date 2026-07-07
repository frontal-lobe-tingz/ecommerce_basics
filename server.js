const express = require("express");
const sequelize = require("./config/database");
const userRoutes = require("./Routes/userRoutes");
const productRoutes = require("./Routes/productRoutes");
const cors = require("cors");

const app = express();


app.use(cors());
app.use(express.json());

app.use("/api/user",userRoutes)
app.use("/api/product",productRoutes);

sequelize.sync()
.then(() => console.log("database connected"))
.catch(err=>console.log(err));


app.listen("5010",() =>{
    console.log("server is running on port 5010")

})

