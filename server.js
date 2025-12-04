import express from 'express'
import dotenv from 'dotenv'
import { connDB } from './config/db.js'
import userrouter from './routes/auth.js'
dotenv.config()

const PORT=process.env.PORT||4005


const app = express();
connDB();


app.use(express.json());
app.use("/api/users/",userrouter)
app.listen(PORT,()=>{
    console.log(`Server started at ${PORT}`)
})