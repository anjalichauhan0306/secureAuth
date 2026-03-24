import express from 'express'
import dotenv from 'dotenv';

dotenv.config();
const app = express();

const PORT = process.env.PORT || 3004;

app.get("/",(req,res)=>{
    res.send("Hello From server");
})

app.listen(PORT, ()=>{
    console.log(`server runing on http://localhost:${PORT}`)
})

