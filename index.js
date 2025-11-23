const express=require("express")
const mongoose=require("mongoose")
const cors=require("cors")
const dotenv=require("dotenv")

dotenv.config()

const PORT=process.env.PORT || 4005

const app=express()

app.use(cors())

app.use(express.json())

mongoose.connect(process.env.mongo_URL)
.then(()=>{
    console.log("mongodb is connecting...")
})
.catch(err=>{
    console.log(err)
})

const emplyoeeaccountSchema=new mongoose.Schema({
    name:String,
    gmail:String,
    password:String
})

const employeeaccountModel=mongoose.model("employeeaccount",emplyoeeaccountSchema)

app.post("/employeeaccount",async(req,res)=>{
        const data=new employeeaccountModel(req.body)
        await data.save()
        res.json("ok")
})

app.get("/employeelogin",async(req,res)=>{
       const data=await employeeaccountModel.find()
       res.json(data)
})


const employeeformSchema=new mongoose.Schema({
    name:String,
    role:String,
    gmail:String
})


const employeeformModel=mongoose.model("employeeform",employeeformSchema)

app.post("/employeeform",async(req,res)=>{
    const data=new employeeformModel(req.body)
    await data.save()
    res.json("ok")
})

app.get("/employeelist",async(req,res)=>{
    const data=await employeeformModel.find()
    res.json(data)
})

app.put("/employeeedit/:id",async(req,res)=>{
    await employeeformModel.findByIdAndUpdate(req.params.id,req.body)
    res.json("ok")
})

app.delete("/employeedelete/:id",async(req,res)=>{
    await employeeformModel.findByIdAndDelete(req.params.id)
    const data=await employeeformModel.find()
    res.json(data)
})

const teamaccountSchema=new mongoose.Schema({
    name:String,
    gmail:String,
    password:String
})

const teamaccountModel=mongoose.model("teamaccount",teamaccountSchema)

app.post("/teamaccount",async(req,res)=>{
    const data= new teamaccountModel(req.body)
    await data.save()
    res.json("ok")
})

app.get("/teamlogin",async(req,res)=>{
    const data=await teamaccountModel.find()
    res.json(data)
})

const teamformSchema=new mongoose.Schema({
    name:String,
    employee1:String,
    employee2:String
})

const teamformModel=mongoose.model("teamform",teamformSchema)

app.post("/teamform",async(req,res)=>{
    const data=new teamformModel(req.body)
    await data.save()
    res.json("ok")
})

app.get("/teamlist",async(req,res)=>{
    const data=await teamformModel.find()
    res.json(data)
})

app.put("/teamedit/:id",async(req,res)=>{
    await teamformModel.findByIdAndUpdate(req.params.id,req.body)
    res.json("ok")
})

app.delete("/teamdelete/:id",async(req,res)=>{
    await teamformModel.findByIdAndDelete(req.params.id)
    const data=await teamformModel.find()
    res.json(data)
})

app.listen(PORT,()=>{
    console.log("Server is running...")
})