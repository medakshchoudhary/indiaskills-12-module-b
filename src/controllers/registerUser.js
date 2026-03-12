import userModel from "../models/users.js"

const registerUser = async (req,res) => {
    const {name,email,password,role} = req.body;
    
    if(!name || !email || !password || !role) {
        res.status(400).json({message:"Any field is missing"})
    };
    
    const user = await userModel.find({email : email});

    if (user) {
        res.json({message:"user alredy exists"
        })
    }

    const registerUser = await userModel.create({
        name: name,
        email: email,
        password:password,
        role:role
    })

    if (registerUser) {
        res.status(201).json({
            "success": true,
            "message": "User registered succesfully"
        })
    }
}

export default registerUser