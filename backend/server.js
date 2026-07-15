import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/mongodb.js'
import conncetCloudinary from './config/cloudinary.js'
import userRouter from './routes/userRoute.js'
import productRouter from './routes/productRoute.js'

const app = express()
const port = process.env.Port || 4000
connectDB()
conncetCloudinary()

//middlware
app.use(express.json())
app.use(cors())


// testing api 
app.get('/',(req,res)=>{
    res.send("api")
})

app.use("/api/user",userRouter)
app.use("/api/product",productRouter)


app.listen(port,()=>{
    console.log('server is runing on port http://localhost:'+port)
})


// mongodb://forever:forever123@ac-t9ecocf-shard-00-00.45hjsxg.mongodb.net:27017,ac-t9ecocf-shard-00-01.45hjsxg.mongodb.net:27017,ac-t9ecocf-shard-00-02.45hjsxg.mongodb.net:27017/?ssl=true&replicaSet=atlas-iyg09i-shard-0&authSource=admin&appName=Cluster0