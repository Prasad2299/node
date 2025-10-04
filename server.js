const express = require('express')
require('./db')
const User = require('./user')
const Company = require('./company')
const app = express()

app.use(express.json())

// app.get("/",async (req,res)=>{
//   try{
//      const data = await User.find({}) 
//      console.log("data==>",data)
//      return res.status(200).json({
//       message:"get data",
//       data
//      })
//   }catch(err)
//   {
//     console.log(err)
//   }
// })

// app.post("/company",async(req,res)=>{
//   try {
//     const company = req.body
//     const addCompany = new C(company)
//     await addCompany.save()
//     return res.status(201).json({
//       message:"data added",
//       person
//     })
//   } catch (error) {
//     console.log(error)
//   }
// })

app.post("/company",async(req,res)=>{
  try {
    const data = req.body
    console.log(data)
    const addCompany = await new Company(data)
    await addCompany.save()
    return res.status(201).json({
      message:'Company has been added succesfully!'
    })
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message:'Internal server error!',
      error
    })
  }
})

app.post("/user",async(req,res)=>{
  try {
    const {name,email,companyId}  = req.body;
    if(!companyId){
      return res.status(400).json({
        message:'enter company'
      })
    }
    const companyDetails = await Company.findById({_id:companyId})
    if(!companyDetails){
      return res.status(404).json({
        message:'Company not found!'
      })
    }
    const isUserExist = await User.findOne({email})
    if(isUserExist){
      console.log("isUserExist",isUserExist)
      isUserExist.companies.push(companyId)
      console.log("isUserExist",isUserExist)
      await isUserExist.save()
      return res.status(200).json({
        message:'User is already exist'
      })
    }
    const newUser = new User({
      name,email,companies:[companyId]
    })
    await newUser.save()
    return res.status(201).json({
      message:'User added',
      newUser
    })
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message:"internal server error"
    })
  }
})

app.get("/users",async(req,res)=>{
  try {
    const data = await User.find({}).populate("companies")
    return res.status(200).json({
      message:'Get all users',
      data
    })
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message:"Internal server error!",
      
    })
  }
})

app.delete("/company/:id",async(req,res)=>{
  try {
    const deleteCompany = await Company.findById({_id:req.params.id})
    return res.status(200).json({
      message:'Deleted company',
      deleteCompany
    })
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message:'Internal server error'
    })
  }
})

app.listen(3000,()=>{
  console.log('server is running currently on port no 3000')
})