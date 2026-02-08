import app from "./src/app.js";
import dotenv from 'dotenv';
import mongoose from 'mongoose';
dotenv.config();

const Db_url = process.env.DB_URL;
mongoose.connect(Db_url).then(()=>{
    console.log("MongoDB connected Sucessful")
})
.catch((err)=>{
    console.log("Error in connecting database: ", err);  
})

// starting the server
const port = process.env.PORT || 3000;
app.listen(port, ()=>{
    console.log(`Server is listening at port: ${port}`);
    
})