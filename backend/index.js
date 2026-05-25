import express from "express"
import mysql from "mysql2"
import cors from "cors"
import { configDB } from "./configDB.js"

const db=mysql.createConnection(configDB)
const app=express()
app.use(cors())
app.use(express.json())
const port = 8000

app.get("/api/categories",(req,resp)=>{
    const sql = "SELECT id, name, photo, descr from categories order by 2 asc"
    db.query(sql,(err,res)=>{
        if(err){
            console.log(err);
            resp.status(500).json({error:"Adatbázis hiba!"})
        }else{
            resp.status(200).send(res)
        }
    })
})

app.get("/api/foodsbycateg/:categId",(req,resp)=>{
    const {categId} = req.params
    const sql = "SELECT foods.title, foods.photo,foods.price,categories.name from categories,foods WHERE categories.id = foods.categId and categId = ? order by 1 asc"
    const values=[categId]
    db.query(sql,values,(err,res)=>{
       if(err){
            console.log(err);
            return resp.status(500).json({error:"Adatbázis hiba!"})
        }
        if(res.length==0){
            return resp.status(404).json({error:"Nincs ilyen kategória!"})
        }
        return resp.status(200).send(res)
    })
})

app.get("/api/foodsbysearch/:searchedWord",(req,resp)=>{
    const {searchedWord} = req.params
    const sql = "SELECT foods.title, foods.photo,foods.price,categories.name from categories,foods WHERE categories.id = foods.categId AND foods.title like ? order by 1 asc;"
    const values=[`%${searchedWord}%`]
    db.query(sql,values,(err,res)=>{
       if(err){
            console.log(err);
            return resp.status(500).json({error:"Adatbázis hiba!"})
        }
        if(res.length==0){
            return resp.status(404).json({msg:"The search has returned no results!"})
        }
        return resp.status(200).send(res)
    })
})

app.put("/api/food/:id/",(req,resp)=>{
    const {id} = req.params
    const {price} = req.body
    const sql = "UPDATE foods set price = ? WHERE id = ?"
    const values = [price,id]
    db.query(sql,values,(err,res)=>{
        if(err){
            console.log(err);
            return resp.status(500).json({error:"Adatbázis hiba!"})
        }
        if(res.affectedRows==0){
            return resp.status(400).json({error:"Nincs ilyen étel!"})
        }else{
            return resp.status(200).send(res)
        }
    })
})

app.post("/api/categories",(req,resp)=>{
    const {name,photo,descr} = req.body
    const sql = "INSERT into categories set name = ?, photo = ?, descr = ?"
    if(name&&photo&&descr){
        const values=[ name, photo, descr]
        db.query(sql,values,(err,res)=>{
        if(err){
            console.log(err);
            return resp.status(500).json({error:"Adatbázis hiba!"})
        }
        return resp.status(200).json({msg:"Sikeres Item successfully added!"})
        })
    }else{
        return resp.status(400).json({error:"Hibás paraméterek!"})
    }
})

app.listen(port,()=>console.log(`server listening on port:${port}`))