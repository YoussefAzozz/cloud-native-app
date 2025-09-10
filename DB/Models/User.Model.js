import { DataTypes } from "sequelize";
import { sequelize } from "../DBConnection.js";
import productModel from "./Product.Model.js";


const userModel = sequelize.define('User',{

    id:{

        type: DataTypes.INTEGER,
        allowNull:false,
        primaryKey:true,
        autoIncrement:true
    },
    userName:{
        type: DataTypes.STRING,
        allowNull: false
    },
    email:{
        type: DataTypes.STRING(200),
        allowNull: false,
        unique:true
    },
    password:{
        type:DataTypes.STRING,
        allowNull:false
    },
    age:{
        type: DataTypes.INTEGER
    },
    confirmEmail:{
        type: DataTypes.BOOLEAN,
        defaultValue:false
    }

});


userModel.hasMany(productModel,{
    onDelete:"CASCADE",
    onUpdate:"CASCADE"
});

productModel.belongsTo(userModel);

export default userModel;