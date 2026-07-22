import express from "express";
import { prisma } from "./db";

import  {CreateUserSchema} from "./types"
import cors from "cors"


const app=express();
app.use(express.json());

app.use(cors());

app.post("/api/v1/signup", async (req,res)=>{
const {success,data}= CreateUserSchema.safeParse(req.body);

if(!success){
    res.status(403).json({
        message: "Invalid username or password"
    })
    return
}

 const user= await  prisma.user.create({
    data: {
        username: req.body.username,
        password: req.body.password 
    }
        
    })
    res.json({
        id: user.id
    })
   
})
app.post("/app/v1/signin",(req,res)=>{
    
})

//avatar
app.post("/app/v1/avatar",(req,res)=>{
    
})
app.post("/app/v1/video",(req,res)=>{
    
})

app.get("/app/v1/video/:videoId",(req,res)=>{
    
})
app.get("/app/v1/videos",(req,res)=>{
    
})
app.get("/app/v1/me",(req,res)=>{
    
})
app.get("/app/v1/models",(req,res)=>{
    
})
app.get("/app/v1/avatar/:avatarId",(req,res)=>{
    
})
app.get("/app/v1/avatars",(req,res)=>{
    
})

app.listen(3000)