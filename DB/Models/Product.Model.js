import { DataTypes } from "sequelize";
import { sequelize } from "../DBConnection.js";
import userModel from "./User.Model.js";




const productModel = sequelize.define('Product',{

    id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        allowNull:false,
        autoIncrement:true
    },
    pName:{
        type: DataTypes.STRING,
        allowNull:false
    },
    price:{
        type: DataTypes.INTEGER,
        allowNull:false
    }

});


export default productModel;