import mongoose from "mongoose";
import dns from "dns"
dns.setServers(["1.1.1.1", "8.8.8.8"]);

const DataBase = async()=>{
    try {
        const con = await mongoose.connect(process.env.MONGO_URL);
        console.log("Database Connect Successfull",con.connection.host)
    } catch (error) {
        console.log("connection failed",error)
    }
};
export default DataBase