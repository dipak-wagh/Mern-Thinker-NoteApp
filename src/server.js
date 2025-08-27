import express from "express"
import notesRoutes from "./routes/notesRoutes.js"
import { connectDB } from "./config/db.js";
import dotenv from "dotenv"

dotenv.config();

console.log(process.env.MONGO_URI);

const app=express()
const PORT = process.env.PORT || 5001
connectDB();

//middleware
app.use(express.json());

//app.use((req,res,next) => {
//    console.log("we just got a new request");
//    next();
//})

app.listen(PORT,()=>{
    console.log("Server started on PORT:",PORT);
});

//mongodb+srv://dipakwagh0502:N22q3JFfpbkxTNNv@cluster0.dbfzhya.mongodb.net/?
// retryWrites=true&w=majority&appName=Cluster0