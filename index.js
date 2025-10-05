import express, { json } from "express";
import dotenv from "dotenv"
import connDB from "./Config/db.js";
import colors from "colors"
import urlRoutes from './Routes/urlRoutes.js'
import morgan from 'morgan'

//dotenv & data base config
dotenv.config()
connDB()

//rest object
const app = express();

//midleware
colors.enable();
app.use(express.json())
app.use(morgan('dev'))

//routes
app.use('/url' , urlRoutes)

//restful api
app.get('/',(req,res)=>{
    res.send('Url Shortner')
})

//port
const port = process.env.SERVER_PORT;

//server

app.listen(port,()=>{
    console.log(`server is running on PORT ${port}`.bgMagenta.white)
})