import { Sequelize } from "sequelize";

const config = {
    DB: "baseprueba",
    U: "root",
    P: "FC@n01176,JF"
}
const conection = new Sequelize(
    config.DB,
    config.U,
    config.P,
    {
        host: 3306,
        dialect: "mysql"
    }
)

export default conection;