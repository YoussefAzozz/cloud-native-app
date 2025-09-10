

import {dbconnection} from "../DB/DBConnection.js";
import userRouter from "./User/User.route.js";
import productRouter from "./Product/Product.route.js";

const bootstrap = (app,express)=>
{
    app.use(express.json());
    dbconnection(); // Database Connection

    // App routing
    app.use('/user',userRouter);    
    app.use('/product',productRouter);

    app.use("*",(req,res,next)=>{
        return res.json({message:"In-Valid routiong"});
    })
}

export default bootstrap;