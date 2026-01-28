import { prisma } from "./lib/prisma";
import express from "express";

const app=express();

app.get("/users",async(req,res)=>{
    const users=await prisma.user.findMany();

    res.json({
        users
    })
})


app.get("/todos/:id",async(req,res)=>{
    const id=req.params.id;

    const user=await prisma.user.findFirst({
        where:{
            id :parseInt(id)
        },
        select:{
            todos:true
        }
    })

    res.json({
        user
    })
})

app.listen(3000,()=>{
    console.log("app listening on port 3000");
    
});
