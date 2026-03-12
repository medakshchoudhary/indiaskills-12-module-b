import userModel from "../models/users.js"

const viewProfile = async (req,res) => {
    const {email} = req.body;
        
        if(!email) {
            res.status(400).json({message:"Enter email field"})
        };
        
        const user = await userModel.findOne({email : email});

        console.log(email,user)
    
        if (user) {
            res.status(200).json({
                "success": true,
                "data": {
                    "id": user._id,
                    "name": user.name,
                    "email": user.email,
                    "role":user.role
                }
            })
        }
}

export default viewProfile