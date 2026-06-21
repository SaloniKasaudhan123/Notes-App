import express, { urlencoded } from 'express';
import connectDB from './config/db.js';
import dotenv from 'dotenv';
import cors from "cors"
import notesRouter from './routes/notesRouter.js';

dotenv.config();

const app = express();
app.use(cors({
    origin : process.env.FRONTEND_URL,
    credentials:true,
}));

const Port = process.env.PORT || 5000;
app.use(express.json());
app.use(express.urlencoded({extended : true}));

try{
    connectDB();
}catch(err){
    throw err
}
app.use("/notes",notesRouter);


app.listen(Port,()=>{
    console.log("server running....");
})