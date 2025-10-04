import mongoose from "mongoose"
import { DB_NAME } from "../constants.js"

const ConnectDb = async () => {
    try {
        const databaseConnected = await mongoose.connect(`${process.env.DB_URL}`)
        console.log(`\n DATABASE CONNECTION SUCCESSFUL || DATABASE HOST : ${databaseConnected.connection.host}`)
        console.log(`DATABASE NAME => ${DB_NAME}`)
    } catch (error) {
        console.log(`DATABSE CONNECTION ERROR = > ${error}`)
    }


}

export default ConnectDb