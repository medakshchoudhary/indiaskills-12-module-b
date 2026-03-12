import userModel from "../models/users.js"

const registerUser = async (req,res) => {
    const {name,email,password,role} = req.body;
    
    if(!name || !email || !password || !role) {
        res.status(400).json({message:"Any field is missing"})
    };

    const user = await userModel.findone({email : email});

    if (user) {
        res.json({message:"user alredy exists"
        })
    }

    
}

export default registerUser