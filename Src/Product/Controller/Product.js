import productModel from "../../../DB/Models/Product.Model.js"
import userModel from "../../../DB/Models/User.Model.js";




export const getAllProudcts = async(req,res,next)=>{

    try {
        const allProducts = await productModel.findAll({
            include:{model:userModel,attributes:['userName','email']}
        });

        return allProducts.length ? res.json({message:"Done",allProducts}) : res.json({message:"No products",allProducts});    
    } catch (error) {
        return res.json({message:"Erorr",error:error.message});
    }
}


export const addProoduct = async(req,res,next)=>{

    try {
        const checkExistedUser = await userModel.findOne({where:{id:req.body.UserId}});
        if (!checkExistedUser) {
            return res.json({message:"UserID is not found"});
        }
        const product = await productModel.create({pName:req.body.pName,price:req.body.price,UserId:req.body.UserId});
        return product ? res.json({message:"Done",product}) : res.json({message:"No products",product});    
    } catch (error) {
        return res.json({message:"Erorr",error:error.message});
    }
}

export const updateProduct = async(req,res,next)=>{

    try {
        
        const product = await productModel.update({price:req.body.price,UserId:req.params.userId},{where:{id:req.params.productId}});
        
        return product[0] ? res.json({message:"Done",product}) : res.json({message:"No products",product});    
    } catch (error) {
        return res.json({message:"Erorr",error:error.message});
    }

}

export const deleteProduct = async(req,res,next)=>{

    try {
        const product = await productModel.destroy({where:{id:req.params.id}});
        
        
        return product ? res.json({message:"Done",product}) : res.json({message:"No products",product});    
    } catch (error) {
        return res.json({message:"Erorr",error:error.message});
    }

}
