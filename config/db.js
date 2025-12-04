import mongoose from "mongoose";

export const connDB=async()=>{
    try{
    const conn = await mongoose.connect(process.env.MONGO_URI)
    console.log(`Mongodb connected ${conn.connection.host}`)
}catch(err){
    console.log(err)
    process.exit(1)

}
}