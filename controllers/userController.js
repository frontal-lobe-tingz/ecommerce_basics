const User = require("../Models/User");

exports.register = async (req,res) => {

    
    try {
    
        const {name,email,password} = req.body;

        const user = await User.create({
        name,email,password    
        })

        res.status(201).json(user);
        console.log("user created")

    } catch (error) {
        res.status(500).json({error:error.message})
    }
    
}

exports.login = async (req,res) =>{
    try {
        
        const {email,password} = req.body;

        const user = await User.findOne({
           
            where : {email:email}
        
        }) 

        if(!user){
            console.log("User not found")
            res.status(404).json({message:"user not found"})
        }

        if (user.password !== password){
        
            res.status(404).json({message:"password incorrect"})
        
        }


    res.status(201).json({
        message:"User logged in",
        user})


    } catch {

res.status(500).json({error:error.message})
    
}
        
    
}