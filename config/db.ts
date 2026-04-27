import mongoose from "mongoose"

const dbconnect = async ()=> {
    try {
        const url = process.env.DBURL as string;
        if(!url) return console.log("DB Url not found!")
        if(mongoose.connection.readyState >= 1) return;
        await mongoose.connect(url)
        return console.log("DB Connected Successful!");
    } catch (error:any) {
        return console.log("DB Error: ",error.message)
    }
}
export default dbconnect;