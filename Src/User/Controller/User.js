import userModel from "../../../DB/Models/User.Model.js";
import productModel from "../../../DB/Models/Product.Model.js";


export const getAllUsers = async (req,res,next)=>{

    try {
        const allUsers = await userModel.findAll({
            include:{model:productModel,attributes:['pName','price']}
            
        });
        
        return res.json({message:"Done",allUsers});
    } catch (error) {
        return res.json({message:"Error",err:error.message});
    }
    
}

export const addUser = async(req,res,next)=>{

    try {
        const checkUserEmail = await userModel.findOne({where:{email:req.body.email}});
        if (checkUserEmail) {
            return res.json({message:"Email already exists"});
        }

        const result = await userModel.create(req.body);

        return res.json({message:"Done",result});
    } catch (error) {
        return res.json({message:"Error",err:error.message});
    }

    

}

export const login = async (req,res,next)=>{
    try {
        const checkUserEmail = await userModel.findOne({where:{email:req.body.email,password:req.body.password}});
        
        return checkUserEmail ? res.json({message:"Done",checkUserEmail}) : res.json({message:"User not found",checkUserEmail});

    } catch (error) {
        return res.json({message:"Error Message",errMessage:error.message});
    }
    
}


export const updateUser = async(req,res,next)=>{
    try {
        const {id} = req.params;
        const {userName} = req.body;
        const updatedUser = await userModel.update({userName:userName},{
            where:{
                id:id
            }
        });
    
        return updatedUser[0] ? res.json({message:"Done",updatedUser}) : res.json({message:"User not exists to update",updatedUser});
    } catch (error) {
        return res.json({message:"Error Message",errMessage:error.message});
        
    }
  
}




export const deleteUser = async(req,res,next)=>{

    try {
        const {id} = req.params;
        const deletedUser = await userModel.destroy({
        where:{
            id:id
        }
    });

        return deletedUser ? res.json({message:"Done",deletedUser}) : res.json({message:"User not exists to delete",deletedUser});
    } catch (error) {
        return res.json({message:"Error Message",errMessage:error.message});
    }
    
}


