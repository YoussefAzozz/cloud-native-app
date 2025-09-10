
import { Sequelize } from "sequelize";


export const sequelize = new Sequelize('week4Sequalize','root','mancity1011',{
    host:'localhost',
    dialect:'mysql'
});

export const dbconnection = async()=>{
    return await sequelize.sync().then(() => console.log(`DB connection Success`))
    .catch(err => console.log(`Fail To connect database ${err}`)
);
}



